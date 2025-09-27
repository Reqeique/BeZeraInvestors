# User Investment Flow

This document outlines the step-by-step process a user follows to invest in a project within the BeZera application.

```mermaid
graph TD
    subgraph "Project Discovery"
        A[Start: User on Homepage] --> B[Browses Project Grid];
        B --> C[Selects a Project Card];
    end

    subgraph "Investment Process"
        C --> D[Views Project Detail Page];
        D --> E[Clicks 'Invest in this Project' Button];
        E --> F[Invest Modal: Amount Step];
        F --> G{Enters Investment Amount};
        G --> H[Clicks 'Continue'];
        H --> I{Server: Initiate Investment};
        I -- Validation Success --> J[Invest Modal: Payment Step];
        I -- Validation Failure --> K[Shows Error Toast & Stays on Amount Step];
    end

    subgraph "Payment & Confirmation"
        J --> L[Clicks 'Simulate Successful Payment'];
        L --> M{Server: Settle Payment & Create Investment Record};
        M -- Success --> N[Invest Modal: Confirmation Step];
        M -- Failure --> O[Shows Payment Failed Toast & Stays on Payment Step];
        N --> P[Views Receipt Details];
        P --> Q[Clicks 'Close'];
    end

    subgraph "Post-Investment"
        Q --> R[Returns to Project Detail Page with updated progress];
        R --> S[Can view investment in Portfolio];
    end
```
