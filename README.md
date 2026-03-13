# CampLearn Landing Page

CampLearn is an offline-first digital learning platform designed to provide high-quality education to displaced youth in IDP camps and underserved communities. This repository contains the source code for the landing page of the CampLearn project.

## Project Overview

CampLearn focuses on bringing curriculum-aligned digital education to environments where internet connectivity is scarce but the potential for learning is limitless.

### Key Features

*   **Offline-First Architecture**: Full curriculum synchronization when connectivity is available, allowing for uninterrupted learning.
*   **Multilingual Support**: Available in 19+ languages, including Arabic, Somali, Tigrinya, French, and Hausa.
*   **Solar & Low-Power Ready**: Optimized to run on low-power Android tablets, making it compatible with solar charging kits.
*   **Teacher Dashboard**: Real-time progress tracking and analytics for educators.
*   **Trauma-Informed UX**: Interfaces designed with psychosocial advisors for a supportive learning experience.

## Tech Stack

*   **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
*   **Language**: [TypeScript](https://www.typescriptlang.org/)
*   **Styling**: Vanilla CSS (Next.js CSS Modules & Global CSS)
*   **Animations**: custom CSS animations and React hooks for scroll-based reveals.

## Getting Started

### Prerequisites

*   Node.js 18.x or later
*   npm or yarn

### Installation

1.  Clone the repository:
    ```bash
    git clone [repository-url]
    cd camplearn-landing
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Start the development server:
    ```bash
    npm run dev
    ```

4.  Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## Project Structure

```text
camplearn-landing/
├── app/               # Next.js App Router files (pages, layouts, styles)
├── components/        # Reusable UI components
├── hooks/             # Custom React hooks
├── public/            # Static assets
└── package.json       # Project dependencies and scripts
```

## Contributing

We welcome contributions! Please feel free to submit a Pull Request or open an issue for any suggestions or bug reports.

## License

This project is licensed under the MIT License - see the LICENSE file for details.
