from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

project = Path.cwd()
outputs = project.parent

hosting = outputs / "creative-growth-studio-hosting-bundle.zip"
static_root = project / "out"
with ZipFile(hosting, "w", compression=ZIP_DEFLATED, compresslevel=6) as archive:
    for path in sorted(static_root.rglob("*")):
        source_video = path.parent.name == "videos" and path.name.startswith("testimonial-") and path.suffix == ".mp4"
        if path.is_file() and not source_video:
            archive.write(path, path.relative_to(static_root).as_posix())

source = outputs / "creative-growth-studio-source-project.zip"
source_files = [
    project / ".gitignore", project / "README.md", project / "eslint.config.mjs",
    project / "next-env.d.ts", project / "next.config.ts", project / "package.json",
    project / "package-lock.json", project / "tsconfig.json",
]
source_files.extend(sorted((project / "src").rglob("*")))
source_files.extend(sorted((project / "public").rglob("*")))
with ZipFile(source, "w", compression=ZIP_DEFLATED, compresslevel=6) as archive:
    for path in source_files:
        if path.is_file():
            archive.write(path, path.relative_to(project).as_posix())

print(f"Created {hosting.name}: {hosting.stat().st_size:,} bytes")
print(f"Created {source.name}: {source.stat().st_size:,} bytes")
