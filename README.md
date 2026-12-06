# Local Database Studio

**Open Your Database Files.**

Open SQL Server, PostgreSQL, MySQL, MariaDB, Oracle Database, MongoDB, Microsoft Access, SQLite, and DuckDB files or supported dumps. You can also open CSV and TSV files, JSON and JSON Lines files, and Microsoft Excel workbooks.

[Download LocalDatabaseStudio.html](https://github.com/LocalStudioDownload/local-database-studio-app/releases/download/2026.12.06/LocalDatabaseStudio.html) · [Product Showcase](https://localstudiodownload.github.io/local-database-studio-app/) · [Official Website](https://localdatabasestudio.com/) · [Feedback](https://github.com/LocalStudioDownload/local-database-studio-app/issues/new/choose)

## Screenshots

### Open a Data File

The first screen shows all 12 supported input formats and lets you browse, drop in a file, or try the sample.

[![Open a Data File](docs/media/open-data-file.jpg)](docs/media/open-data-file.jpg)

[Explore Records](#explore-records) · [Visual Query Designer](#visual-query-designer) · [Export a Database](#export-a-database)

### Explore Records

Open a table, inspect columns and records, and page through the Harborline Orders data.

[![Explore Records](docs/media/orders-grid.jpg)](docs/media/orders-grid.jpg)

### Visual Query Designer

See how Orders, Customers, and SalesReps connect and choose the columns to return.

[![Visual Query Designer](docs/media/designer-query-layout.jpg)](docs/media/designer-query-layout.jpg)

### Inspect the Generated SQL

Read the SQL beside the selected columns and joins.

[![Inspect the Generated SQL](docs/media/designer-query-sql.jpg)](docs/media/designer-query-sql.jpg)

### Review Query Results

Run the saved query and inspect its output from the Designer.

[![Review Query Results](docs/media/designer-query-results.jpg)](docs/media/designer-query-results.jpg)

### Table Designer

Review the Orders columns, data types, and primary key.

[![Table Designer](docs/media/designer-orders-table.jpg)](docs/media/designer-orders-table.jpg)

### Relationship Designer

Trace the foreign key from Orders to Customers.

[![Relationship Designer](docs/media/designer-foreign-key.jpg)](docs/media/designer-foreign-key.jpg)

### View Designer

Inspect the source tables and SQL for the saved Open Orders view.

[![View Designer](docs/media/designer-saved-view.jpg)](docs/media/designer-saved-view.jpg)

### Export a Database

Select the database objects and a supported destination format.

[![Export a Database](docs/media/export-workspace.jpg)](docs/media/export-workspace.jpg)

### Local Security Check

Check the local protections while the populated Orders grid is open.

[![Local Security Check](docs/media/local-security.jpg)](docs/media/local-security.jpg)

## Product Demonstration

[![Local Database Studio walkthrough](docs/media/readme-demo.gif)](https://localstudiodownload.github.io/local-database-studio-app/#demo)

[Watch the Full Walkthrough](https://localstudiodownload.github.io/local-database-studio-app/#demo)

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
| [PostgreSQL](https://localstudiodownload.github.io/postgresql/) | Plain SQL Dumps |
| [MySQL](https://localstudiodownload.github.io/mysql/) | SQL Dumps |
| [MariaDB](https://localstudiodownload.github.io/mariadb/) | SQL Dumps |
| [Oracle Database](https://localstudiodownload.github.io/oracle/) | SQL and DDL Scripts |
| [MongoDB](https://localstudiodownload.github.io/mongodb/) | BSON and Extended JSON |
| [Microsoft Access](https://localstudiodownload.github.io/microsoft-access/) | MDB, ACCDB |
| [SQLite](https://localstudiodownload.github.io/sqlite/) | SQLite, SQLite3, DB |
| [DuckDB](https://localstudiodownload.github.io/duckdb/) | DuckDB and Parquet |
| [CSV and TSV](https://localstudiodownload.github.io/csv/) | Delimited Files |
| [JSON](https://localstudiodownload.github.io/json/) | JSON and JSON Lines |
| [Microsoft Excel](https://localstudiodownload.github.io/excel/) | XLSX Workbooks |

## Get Started

1. [Download the standalone HTML](https://github.com/LocalStudioDownload/local-database-studio-app/releases/download/2026.12.06/LocalDatabaseStudio.html) and open it in a compatible browser.
2. Select **Try a Sample** to load Harborline Supply, or choose a supported file on your device.
3. Follow the [Getting Started guide](https://localstudiodownload.github.io/local-database-studio-app/getting-started/) and [verify the release checksum](https://localstudiodownload.github.io/local-database-studio-app/releases/).

The offline workspace processes chosen files locally. Read the [Privacy and Security Guide](https://localstudiodownload.github.io/privacy-and-security/) for the browser permission and file-access details.

## Source, License, and Feedback

The release HTML contains the application source. The first-party product is distributed under the [Open Technology Movement Public License](LICENSE.txt). Bundled components keep their [original notices and terms](THIRD-PARTY-NOTICES.txt).

[Releases](https://github.com/LocalStudioDownload/local-database-studio-app/releases) · [Changelog](CHANGELOG.md) · [Roadmap](ROADMAP.md) · [Contributing](CONTRIBUTING.md) · [Open Technology Movement](https://opentechnologymovement.org/)
