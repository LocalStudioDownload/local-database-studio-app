# Local Database Studio

**Explore. Design. Export.**

Open local database files, inspect records, build queries visually, and export compatible data from one browser workspace. Free, local-first software in a single offline HTML file.

[Download LocalDatabaseStudio.html](https://github.com/LocalStudioDownload/local-database-studio-app/releases/download/2026.12.06/LocalDatabaseStudio.html) · [Product Showcase](https://localstudiodownload.github.io/local-database-studio-app/) · [Official Website](https://localdatabasestudio.com/) · [Feedback](https://github.com/LocalStudioDownload/local-database-studio-app/issues/new/choose)

[![Local Database Studio animated product demonstration](docs/media/readme-demo.gif)](https://localstudiodownload.github.io/local-database-studio-app/#demo)

## Five Million SQLite Orders

The December 6 benchmark used a 731 MiB SQLite fixture. Median open time was **670.5 ms**, median 50-row reader time was **1.0 ms** (2.4 ms p95), and median seek-to-grid-update time was **45.1 ms**. [Benchmark Method and Data](https://localstudiodownload.github.io/benchmarks/)

[![The last 50 rows of five million SQLite orders](docs/media/five-million-orders.jpg)](https://localstudiodownload.github.io/benchmarks/)

## Explore, Design, and Export

- Browse records and query local files with supported read-only syntax.
- Inspect joins and design tables, keys, views, and supported stored procedure definitions.
- Convert supported objects and data to compatible output formats. Check each destination’s coverage before migration.

[Full Screenshot Gallery](https://localstudiodownload.github.io/local-database-studio-app/#screenshots) · [45-Second Trailer](https://localstudiodownload.github.io/local-database-studio-app/#demo) · [Workflow Guide](https://localstudiodownload.github.io/local-database-studio/)

## Supported Inputs

| Engine or Format | Common Inputs |
| --- | --- |
| [Microsoft SQL Server](https://localstudiodownload.github.io/sql-server/) | MDF, BAK, BACPAC, DACPAC |
| [SQLite](https://localstudiodownload.github.io/sqlite/) | SQLite, SQLite3, DB |
| [PostgreSQL](https://localstudiodownload.github.io/postgresql/) | Plain SQL dumps |
| [MySQL](https://localstudiodownload.github.io/mysql/) | SQL dumps |
| [MariaDB](https://localstudiodownload.github.io/mariadb/) | SQL dumps |
| [Oracle Database](https://localstudiodownload.github.io/oracle/) | SQL and DDL scripts |
| [Microsoft Access](https://localstudiodownload.github.io/microsoft-access/) | MDB, ACCDB |
| [DuckDB](https://localstudiodownload.github.io/duckdb/) | DuckDB and Parquet |
| [MongoDB](https://localstudiodownload.github.io/mongodb/) | BSON and Extended JSON |
| [CSV and TSV](https://localstudiodownload.github.io/csv/) | Delimited files |
| [JSON](https://localstudiodownload.github.io/json/) | JSON and JSON Lines |
| [Microsoft Excel](https://localstudiodownload.github.io/excel/) | XLSX workbooks |

## Get Started

1. [Download the standalone HTML](https://github.com/LocalStudioDownload/local-database-studio-app/releases/download/2026.12.06/LocalDatabaseStudio.html) and open it in a compatible browser.
2. Select **Try a Sample** to load Harborline Supply, or choose a supported file on your device.
3. Follow the [Getting Started guide](https://localstudiodownload.github.io/local-database-studio-app/getting-started/) and [verify the release checksum](https://localstudiodownload.github.io/local-database-studio-app/releases/).

The offline workspace processes chosen files locally. Read the [Privacy and Security Guide](https://localstudiodownload.github.io/privacy-and-security/) for the browser permission and file-access details.

## Source, License, and Feedback

The release HTML contains the application source. The first-party product is distributed under the [Open Technology Movement Public License](LICENSE.txt). Bundled components keep their [original notices and terms](THIRD-PARTY-NOTICES.txt).

[Releases](https://github.com/LocalStudioDownload/local-database-studio-app/releases) · [Changelog](CHANGELOG.md) · [Roadmap](ROADMAP.md) · [Contributing](CONTRIBUTING.md) · [Open Technology Movement](https://opentechnologymovement.org/)
