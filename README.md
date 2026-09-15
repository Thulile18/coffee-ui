Lofty Solutions — Coffee Shop Landing Page

Project Socialify:

<img src="https://socialify.git.ci/Thulile18/coffee-ui/image?language=1&owner=1&name=1&stargazers=1&theme=Light" alt="coffee-ui" width="640" height="320" />


Built with: React 19 | TypeScript | Vite | Component-Scoped Plain CSS | MIT License

A front-end implementation of the Lofty Solutions coffee shop UI design, built as a fully responsive landing page optimized across mobile, tablet, and desktop viewports.

Explore Demo: https://github.com
Report Bug: https://github.com/issues
Request Feature: https://github.com/issues

 Project Description

coffee-ui is a production-ready React TypeScript web application that replicates the premium Lofty Solutions coffee shop user interface. It uses component-scoped plain CSS files rather than bulky frameworks.

Key Objectives:

* Design Fidelity: Accurately replicate the Lofty Solutions design.
* Performance: Leverage Vite for fast compilation.
* Maintainability: Keep styles clean and isolated.
* Structural Integrity: Guarantee strong type safety.

 Folder Structure

public/ — Static asset directory for raw files like manifests, icons and robots.txt.
src/ — Core application source directory hosting all runtime code.
src/assets/ — Asset repository split into vector icons and raster image assets.
src/components/ — Shared, stateless atomic user interface elements used across multiple layouts.
src/features/ — Domain-driven modules containing component logic separated by business concern.
src/features/blogs/ — Isolated blog module housing components and domain-specific data types.
src/features/categories/ — Category selection domain managing product group filtering and layouts.
src/features/home/ — Landing page domain containing high-impact promotional view components.
src/features/milkshakes/ — Specialty beverage domain containing specific component views and logic.
src/ui/ — Global structural layout components that wrap application views consistently.
src/App.tsx — Root component responsible for high-level structure and provider orchestration.
src/index.css — Global style definitions, design tokens and CSS framework initializers.
src/main.tsx — Application entry point handles DOM target selection and hydration bootstrapping.
.gitignore — Source control configuration preventing lockfiles, build artifacts and secrets leakage.
index.html — Single-page application entry template containing the root viewport mount node.
package.json — Manifest declaration mapping dependency trees, project metadata and automation scripts.
README.md — Technical documentation detailing system requirements, installation and deployment steps.
tsconfig.json — Static analysis configuration mapping compilation boundaries and type constraints.

Features

* Modern Presentation: Renders categories, features, and blog cards.
* Clean Architecture: Isolates styles per component.
* Resource Safety: Validates asset paths.
* Design Token Management: Standardizes typography and color in CSS.
* Multi-Device Support: Responsive scaling.
* Performance: Minimal framework overhead.

 Installation and Setup

Prerequisites:

* Node.js (v18.0.0 or higher recommended)
* npm node package manager

Local Development Setup:

1. Clone the repository: git clone https://github.com.git
2. Navigate to directory: cd coffee-ui
3. Install node dependencies: npm install
4. Boot the local development server: npm run dev
5. Open the local address provided in your web browser.

Production:

* Compile: npm run build
* Preview: npm run preview

 Asset Integration Guide

Place local images inside the src/assets/ folder. Refer to the project files for specific naming conventions.

 Contributing

1. Fork the Project
2. Create your Feature Branch: git checkout -b feature/AmazingFeature
3. Commit your Changes: git commit -m 'Add some AmazingFeature'
4. Push to the Branch: git push origin feature/AmazingFeature
5. Open a Pull Request

Add Ons:

Youtube, Google and Github


 License

Distributed under the MIT License. See LICENSE for more information.

 Author

Thulile18
* GitHub Profile: https://github.com
* Repository Location: https://github.com
