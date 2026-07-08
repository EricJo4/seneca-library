📚 Seneca Library

An interactive library management web app — a full React reimplementation of a C++ console application, built around real circulation data, live overdue-fine calculation, and a card-catalog inspired interface.

Source Code: https://github.com/EricJo4/MyGitHub/tree/main/Academic%20Works/C%2B%2B/Seneca%20Library%20Application

🔗 Live Demo — https://seneca-library.vercel.app/
----------------------------------------------------------
What this is

Seneca Library started as a C++ console application built around class inheritance (Publication → Book), stream operator overloading, and manual memory management — a classic academic systems-programming project with ~20 source files and a real circulation dataset of 330+ books and periodicals.

This project takes that same domain logic — checkout rules, overdue-fine calculation, membership validation, soft-delete records — and reimplements it as a browser-based application, translating a console menu system into a direct-manipulation interface built around an index-card metaphor.

It's not a UI skin over the same code. Every piece of business logic (date validation, the $0.50/day late fee after a 15-day loan period, 5-digit membership number rules, reference-number bookkeeping) was traced from the original C++ source and ported to JavaScript by hand.

----------------------------------------------------------

Features

Catalog browsing — search by title, filter by type (Book / Publication) and loan status
Check out — validates a 5-digit membership number before lending
Return — automatically calculates late fees ($0.50/day after a 15-day loan period)
Add / Remove — add new books or publications to the catalog, or retire existing ones
Adjustable library clock — move the simulated "today" date to see overdue calculations update live
Real circulation data (330+ records) parsed from the original app's data file format

----------------------------------------------------------

Tech stack

LayerToolFrameworkReact (Hooks)Build toolViteStylingCustom CSS-in-JS (no framework)Original logic ported fromC++ (inheritance, Rule of Three, stream operator overloading)DeploymentVercel

----------------------------------------------------------
Running it locally

bashgit clone https://github.com/EricJo4/seneca-library.git
cd seneca-library
npm install
npm run dev

Then open the local URL printed in your terminal (typically http://localhost:5173).

----------------------------------------------------------
Project background

The original C++ implementation modeled a library's circulation desk:


Streamable — a pure virtual interface for stream I/O (operator<< / operator>>)
Publication — the base record: title, shelf location, membership number, checkout date, library reference number
Book — extends Publication with an author field
Date — custom date validation, leap-year-aware day counting, comparison operators
Menu / LibApp — a console menu system driving add / remove / checkout / return / search flows


This app preserves that logic while rethinking the interaction model: instead of numbered console menus, each publication is a clickable index card; checking out or returning opens a "due date slip" styled after the paper cards once glued into the back of library books.
----------------------------------------------------------
License

MIT — feel free to fork or reuse.
