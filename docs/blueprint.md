# **App Name**: BeZera Invest

## Core Features:

- Project Listing & Filtering: Display a filterable list of publicly available farm projects with key details such as title, region, minimum contribution, and funding progress.
- Project Details Page: Show a detailed view of a selected project including a map, images, yield/timeline information, profit share details, and minimum contribution.
- Investment Amount Entry: Allow investors to enter the amount they wish to invest, validating that it meets or exceeds the project's minimum contribution requirement. Provide clear error messaging if the amount is insufficient.
- Mock Payment Simulation: Simulate a payment process by calling initiateInvestment and providing 'Simulate Success/Fail' options (in development mode) that call simulatePaymentWebhook.  No actual payment processing occurs.
- Investment Confirmation & Receipt: After a simulated successful payment, display a receipt showing key details such as the investment ID, amount invested, project title, and payment status.
- Investment Portfolio: Display a list of the current user's investments with status badges indicating their current state. Each investment links to the corresponding project details page.
- AI-Powered Project Summaries: Provide short, informative summaries of each farm project, powered by a generative AI tool that helps potential investors quickly grasp key details.  The AI uses reasoning to decide which details from the complete project record would be most relevant to display.

## Style Guidelines:

- Primary color: Warm orange (#FF7F50) to convey growth and opportunity, but avoid direct visual cliches.
- Background color: Very light orange (#FAF0E6), almost white, providing a clean, uncluttered feel.
- Accent color: Blue (#87CEEB), provides contrast and a sense of trust.
- Headline font: 'Playfair', a modern serif font for an elegant and high-end feel. Body Font: 'PT Sans', a versatile sans-serif to complement 'Playfair' and ensure readability for larger text.
- Use clear, modern icons to represent different aspects of farming and investment. Icons should be consistent with the overall clean design aesthetic.
- Employ a mobile-first, responsive design with a grid layout for project listings. Ensure a consistent user experience across devices (360px–1200px).
- Use subtle transitions and animations to provide feedback on user interactions, such as loading states and successful investment submissions.