📚 Seneca Library

C++ 콘솔 프로그램을 React로 완전히 재구현한 인터랙티브 도서관 관리 웹앱입니다. 실제 대출 데이터, 실시간 연체료 계산, 색인 카드(index card)에서 영감을 받은 인터페이스로 구성되어 있습니다.

원본 소스 코드: https://github.com/EricJo4/MyGitHub/tree/main/Academic%20Works/C%2B%2B/Seneca%20Library%20Application

🔗 라이브 데모 — https://seneca-library.vercel.app/
----------------------------------------------------------

프로젝트 소개

Seneca Library는 원래 클래스 상속(Publication → Book), 스트림 연산자 오버로딩, 수동 메모리 관리를 기반으로 만든 C++ 콘솔 애플리케이션에서 시작했습니다. 약 20개의 소스 파일과 330여 건의 실제 도서/정기간행물 대출 데이터를 갖춘, 전형적인 학술 시스템 프로그래밍 프로젝트였습니다.

이 프로젝트는 그 동일한 도메인 로직 — 대출 규칙, 연체료 계산, 회원번호 검증, 소프트 삭제 방식 — 을 그대로 유지하면서 브라우저 기반 애플리케이션으로 재구현했습니다. 콘솔 메뉴 시스템을 색인 카드 메타포 중심의 직접 조작(direct-manipulation) 인터페이스로 전환한 것이 핵심입니다.

단순히 같은 코드에 UI만 입힌 것이 아닙니다. 날짜 유효성 검사, 15일 대출 기간 초과 시 하루당 $0.50의 연체료, 5자리 회원번호 규칙, 참조번호(reference number) 관리 방식 등 모든 비즈니스 로직을 원본 C++ 소스코드에서 직접 추적해 JavaScript로 하나하나 이식했습니다.

----------------------------------------------------------
주요 기능


카탈로그 탐색 — 제목으로 검색, 유형(도서/정기간행물) 및 대출 상태로 필터링
대출(Check out) — 대출 전 5자리 회원번호 유효성 검증
반납(Return) — 15일 대출 기간 초과 시 하루당 $0.50의 연체료 자동 계산
추가/삭제 — 새 도서 또는 정기간행물을 카탈로그에 추가하거나 기존 항목 제거
조정 가능한 도서관 시계 — 시뮬레이션된 "오늘" 날짜를 직접 조정해 연체 계산이 실시간으로 바뀌는 것을 확인 가능
원본 앱의 데이터 파일 포맷을 그대로 파싱한 실제 대출 데이터(330건 이상)

----------------------------------------------------------
기술 스택

영역도구프레임워크React (Hooks)빌드 도구Vite스타일링커스텀 CSS-in-JS (별도 프레임워크 없음)원본 로직 출처C++ (상속, Rule of Three, 스트림 연산자 오버로딩)배포Vercel

----------------------------------------------------------
로컬에서 실행하기

bashgit clone https://github.com/EricJo4/seneca-library.git
cd seneca-library
npm install
npm run dev

터미널에 출력되는 로컬 주소(보통 http://localhost:5173)를 브라우저에서 열면 됩니다.

----------------------------------------------------------
프로젝트 배경

원본 C++ 구현은 도서관 대출 데스크를 다음과 같이 모델링했습니다:


Streamable — 스트림 입출력(operator<< / operator>>)을 위한 순수 가상 인터페이스
Publication — 기본 레코드: 제목, 서가 위치, 회원번호, 대출일, 도서관 참조번호
Book — Publication을 확장해 저자 필드를 추가
Date — 커스텀 날짜 유효성 검사, 윤년을 고려한 일수 계산, 비교 연산자
Menu / LibApp — 추가/삭제/대출/반납/검색 흐름을 처리하는 콘솔 메뉴 시스템


이 웹앱은 해당 로직은 그대로 유지하면서 인터랙션 방식만 재설계했습니다. 번호로 선택하는 콘솔 메뉴 대신, 각 출판물은 클릭 가능한 색인 카드로 표시되며, 대출/반납 시에는 예전 도서 뒤표지에 붙어있던 대출 카드를 본떠 만든 "대출 카드(due date slip)"가 열립니다.
----------------------------------------------------------
라이선스

MIT — 자유롭게 포크하거나 재사용하셔도 됩니다.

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
