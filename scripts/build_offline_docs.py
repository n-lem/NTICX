import hashlib
import json
import sys
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
CONTENT_DIRS = (
    "01_Planificacion_y_Cronograma",
    "02_Guia_Docente",
    "03_Guia_Estudiantes",
    "04_Cuadernillo_Actividades",
    "05_Evaluaciones",
    "Bibliografía",
)

# Archivos de la aplicación que el service worker guarda para uso offline.
# Su contenido forma parte de la versión: cualquier cambio renueva el caché
# automáticamente, sin editar service-worker.js a mano.
APP_SHELL = (
    "index.html",
    "actividades.html",
    "documento.html",
    "styles.css",
    "actividades.css",
    "app.js",
    "data.js",
    "ilustraciones.js",
    "afiches.js",
    "theme.js",
    "actividades.js",
    "misiones.js",
    "documento.js",
    "offline.js",
    "favicon.svg",
    "06_Sitio_Web_Consulta/index.html",
    "06_Sitio_Web_Consulta/materiales.html",
    "06_Sitio_Web_Consulta/calendario.html",
    "06_Sitio_Web_Consulta/documento.html",
)


def build_outputs():
    documents = {}
    for folder in CONTENT_DIRS:
        for path in sorted((ROOT / folder).rglob("*.md")):
            relative_path = path.relative_to(ROOT).as_posix()
            documents[relative_path] = path.read_text(encoding="utf-8")

    document_json = json.dumps(documents, ensure_ascii=False, separators=(",", ":"))
    assets = sorted(documents)
    curriculum_pdf = ROOT / "Diseño_Curricular" / "tic_4_final_web.pdf"
    if curriculum_pdf.exists():
        assets.append(curriculum_pdf.relative_to(ROOT).as_posix())
    img_dir = ROOT / "assets" / "img"
    img_files = sorted(img_dir.rglob("*")) if img_dir.exists() else []
    for img_path in img_files:
        if img_path.is_file() and img_path.suffix.lower() in (".jpg", ".jpeg", ".png", ".webp", ".svg"):
            assets.append(img_path.relative_to(ROOT).as_posix())

    manifest_json = json.dumps(assets, ensure_ascii=False, separators=(",", ":"))
    shell_json = json.dumps(list(APP_SHELL), ensure_ascii=False, separators=(",", ":"))
    digest = hashlib.sha256()
    for relative_path in sorted(documents):
        digest.update((relative_path + "\0" + documents[relative_path] + "\0").encode("utf-8"))
    if curriculum_pdf.exists():
        digest.update(curriculum_pdf.relative_to(ROOT).as_posix().encode("utf-8") + b"\0")
        digest.update(curriculum_pdf.read_bytes())
    for img_path in img_files:
        if img_path.is_file() and img_path.suffix.lower() in (".jpg", ".jpeg", ".png", ".webp", ".svg"):
            digest.update(img_path.relative_to(ROOT).as_posix().encode("utf-8") + b"\0")
            digest.update(img_path.read_bytes())
    for relative_path in APP_SHELL:
        shell_file = ROOT / relative_path
        if not shell_file.exists():
            raise SystemExit(f"Falta un archivo de la aplicación: {relative_path}")
        # Normalizar saltos de línea para que la versión no dependa de CRLF/LF.
        digest.update(relative_path.encode("utf-8") + b"\0")
        digest.update(shell_file.read_bytes().replace(b"\r\n", b"\n") + b"\0")
    version = digest.hexdigest()[:16]
    return {
        ROOT / "offline-documents.js": (
            "window.NTICX_OFFLINE_DOCUMENTS = Object.freeze(" + document_json + ");\n"
        ),
        ROOT / "offline-manifest.js": (
            "self.NTICX_OFFLINE_VERSION = " + json.dumps(version) + ";\n"
            "self.NTICX_APP_SHELL = Object.freeze(" + shell_json + ");\n"
            "self.NTICX_OFFLINE_ASSETS = Object.freeze(" + manifest_json + ");\n"
        ),
    }


def main():
    outputs = build_outputs()
    stale = []
    for path, content in outputs.items():
        if not path.exists() or path.read_text(encoding="utf-8").replace("\r\n", "\n") != content:
            stale.append(path.name)

    if "--check" in sys.argv:
        if stale:
            raise SystemExit("Offline bundle is out of date: " + ", ".join(stale))
        print(f"Offline bundle is up to date ({len(outputs)} generated files).")
        return

    for path, content in outputs.items():
        path.write_text(content, encoding="utf-8", newline="\n")
    total_bytes = sum(path.stat().st_size for path in outputs)
    print(f"Generated {len(outputs)} offline files ({total_bytes} bytes).")


if __name__ == "__main__":
    main()
