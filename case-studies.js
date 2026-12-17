// Text fields accept a paragraph or an array. Workflow and engineering entries use [heading, description] pairs.
const projects = {
  "sitelive": {
    "name": "SiteLive.ai",
    "kind": "AI website builder",
    "intro": "A conversation becomes a working Next.js website, complete with hosting, a custom domain and a way to undo changes.",
    "overview": [
      "SiteLive.ai is a conversational website builder. An owner describes a business in the dashboard, reviews a live preview and requests edits in the same conversation. The AI agent creates and modifies a Next.js codebase that the owner can keep.",
      "The dashboard tracks generation, compilation and publishing as they happen. AWS hosts the resulting site on a SiteLive subdomain or an address the owner connects. Requests made by WhatsApp or phone use the same build and deployment process."
    ],
    "role": "I worked on the backend that connects the business owner’s requests to AI-assisted website generation and editing. My part covered how the product uses a description to create content and how it handles subsequent requests against an existing website.",
    "domain": "Website automation",
    "status": "Live product",
    "tags": [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Claude",
      "Supabase",
      "PostgreSQL",
      "AWS CodeBuild",
      "CloudFront",
      "Route 53",
      "Stripe",
      "WhatsApp API"
    ],
    "url": "https://sitelive.ai/",
    "urlLabel": "Visit live product",
    "image": "sitelive.png",
    "alt": "SiteLive.ai prompt editor with a business description field and website creation button.",
    "need": "A small business owner should be able to go from an idea to a public URL without choosing a framework, setting up a build server or learning DNS. They also need control after launch. They may want to keep their own domain, take the source code elsewhere or undo an edit that looked better in the preview.",
    "problem": [
      "Editing a live site requires the agent to understand both the business and the current code. A request to reposition one section should preserve previous changes elsewhere on the page. The project files provide the context for each new edit.",
      "Publishing introduces a second problem. A model can finish writing code before the build succeeds. Even a successful build can produce a page with an awkward line break or overlapping text. The editor needs to distinguish generation, compilation and the actual result a visitor sees."
    ],
    "solution": "SiteLive keeps the project files in cloud storage and gives the agent both the business context and the current code. The dashboard shows a preview and progress through each build stage. An owner can stop a build, review pending changes or return to a saved version.",
    "built": [
      "Backend support for turning the information gathered in a conversation into content for the generated site.",
      "AI integrations for follow-up edits, including requests that change the wording of a page or the way its sections appear.",
      "Support for the ongoing update process so an owner can keep working on the same site after the initial generation."
    ],
    "technical": "The generated application uses Next.js, React and Tailwind CSS. The project files give the editing agent and the build service a common reference for what should go live.",
    "outcome": [
      "Owners can publish a Next.js website in minutes, retain the source code and manage updates from the dashboard, WhatsApp or a phone call.",
      "Each release has a saved version that the owner can restore in one click. After deployment, the automated inspector can review the live site, correct visual issues and republish it."
    ],
    "flowTitle": "From a business brief to a live URL",
    "flow": [
      [
        "Collect the brief",
        "A dashboard chat, WhatsApp message or phone call starts the request. The service gathers the business details needed for the site."
      ],
      [
        "Edit the project",
        "Claude reads the relevant source and writes changes into a Next.js project. The owner can inspect the result in the dashboard."
      ],
      [
        "Build and publish",
        "AWS CodeBuild compiles the application. CloudFront serves the deployed site, and Route 53 routes its address."
      ],
      [
        "Review the live page",
        "An automated inspector can capture the published page, review it visually and send a correction through another build."
      ]
    ],
    "engineering": [
      [
        "Three different ways to recover",
        "Stopping an active build, discarding pending work and restoring a release address different points in the process. A release snapshot preserves the source at deployment time. If the owner dislikes an already published redesign, that snapshot provides a known version to restore."
      ],
      [
        "Reviewing the published page",
        "A successful build confirms that the source compiles. The visual check examines how the page actually renders. The inspector sends a screenshot of the live page to the model so it can identify layout problems, revise the code and publish a correction."
      ],
      [
        "Hosting and billing",
        "A customer can publish under a SiteLive subdomain or connect a separate domain. The platform handles DNS setup and uses Stripe for paid plans with a monthly allocation of build credits."
      ]
    ]
  },
  "rag-document-assistant": {
    "name": "RAG Document Assistant",
    "kind": "Document intelligence platform",
    "intro": "A full-stack system for grounded conversations with PDF and DOCX documents.",
    "overview": "The assistant lets people ask questions about PDF and DOCX files. It retrieves passages from uploaded documents and uses them as evidence for each answer.",
    "role": "Full-stack architecture and development",
    "domain": "Document intelligence",
    "status": "Open-source project",
    "tags": [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "pgvector",
      "JWT",
      "RAG",
      "LLM APIs"
    ],
    "url": "https://github.com/Prashant-kumar070/python-document-processor",
    "urlLabel": "View source code",
    "image": "ai-rag.png",
    "alt": "Document assistant showing a file upload area beside the document library.",
    "need": "Readers need to find information across long documents and check where an answer came from.",
    "problem": "A question can describe a concept without using the terms found in the file. An answer without a citation also leaves the reader searching for the original passage.",
    "solution": "The system searches by meaning, passes relevant passages to the language model and includes citations with the response.",
    "built": [
      "PDF and DOCX uploads with background processing.",
      "Document splitting, vector storage and semantic search.",
      "A chat interface with cited answers and support for multiple language models."
    ],
    "technical": "FastAPI handles authenticated requests using JWT. Background jobs split documents into chunks and generate embeddings. PostgreSQL stores the vectors with pgvector so the application can retrieve related passages before calling an LLM.",
    "outcome": "Readers can follow a citation back to the document and check the answer against the original text."
  },
  "actively-black": {
    "name": "Actively Black",
    "kind": "Mobile commerce & fitness rewards",
    "intro": "An athleisure app that lets customers earn loyalty credit from workouts and spend it at checkout.",
    "overview": [
      "Actively Black brings its Shopify storefront, fitness rewards and community features together in one mobile app. Customers who opt in can earn loyalty credit from eligible activity and redeem it at checkout. Shopping remains available without health data access.",
      "React Native provides the navigation, fitness dashboard, leaderboard and media screens. A Shopify WebView handles selected shopping steps. The NestJS backend manages reward processing and integrations, while authorised staff use a Next.js dashboard to adjust content, promotions and earning rules."
    ],
    "role": "I developed Laravel services alongside the team’s NestJS backend. My responsibility was the commerce side of the integration, including APIs for product, customer and order information. The broader app also involved mobile engineering, fitness data processing and the administrative dashboard.",
    "domain": "Mobile commerce",
    "status": "Client project",
    "tags": [
      "Laravel",
      "REST APIs",
      "NestJS",
      "MongoDB",
      "React Native",
      "Shopify",
      "Rivo",
      "HealthKit",
      "Health Connect",
      "Next.js",
      "OneSignal",
      "Amazon S3"
    ],
    "image": "ab-app.jpg",
    "alt": "Actively Black mobile storefront showing featured products.",
    "need": "The brand wanted to reward eligible movement without asking customers to start over with another store or loyalty account. A customer who declines fitness tracking still needs to browse products, use the cart and complete a purchase. Staff also need to change promotions and earning rules without releasing a new app each time.",
    "problem": [
      "Consider a phone that loses its connection just after uploading a workout. The customer sees a failed sync, but the server may already have processed the activity. A retry should recover a missed workout without awarding the customer twice.",
      "There are two places where duplication matters. The backend has to recognise activity it has already counted. It also has to account for credit that may already have reached the loyalty provider. A daily earning limit alone cannot settle either question."
    ],
    "solution": "The team kept commerce inside Shopify and built the fitness and community screens in React Native. Health permissions govern the activity features. The backend decides which records qualify and how much credit to award, and the loyalty integration makes approved value available at checkout.",
    "built": [
      "Laravel endpoints for product data used by the mobile shopping experience.",
      "Customer and order APIs connecting account information with shopping activity.",
      "Server-side integrations with external commerce services so the mobile client could use those operations through backend APIs."
    ],
    "technical": "The system combines a native mobile interface, a hosted storefront and backend services. Each has a different responsibility when someone moves from a workout to a purchase.",
    "outcome": [
      "A customer can earn credit from an eligible workout and spend it in the existing store. Customers who keep their activity private can use that same storefront.",
      "The brand can run promotions and adjust reward rules from the dashboard. The distinction between activity processing and loyalty credit also gives the team a way to investigate a missing or repeated reward."
    ],
    "flowTitle": "How a workout reaches checkout",
    "flow": [
      [
        "Permission",
        "The customer opts in to activity access through Apple HealthKit or Google Health Connect. Revoking access leaves the store available."
      ],
      [
        "Activity sync",
        "The app submits eligible records to the backend. Interrupted transfers can be retried when the device reconnects."
      ],
      [
        "Reward calculation",
        "The NestJS service checks for previously processed activity and applies the brand’s earning rules and daily ceiling."
      ],
      [
        "Loyalty credit",
        "The platform synchronises approved value with Rivo. Reconciliation helps identify differences between the calculation and the loyalty record."
      ],
      [
        "Redemption",
        "The customer sees the reward in the shopping experience and can apply it during Shopify checkout."
      ]
    ],
    "engineering": [
      [
        "Storefront sessions",
        "React Native supplies navigation around a Shopify WebView. Product, cart and checkout pages can reuse the existing store. Routing and session handling matter here because the shopper expects the same cart when moving between custom app screens and the storefront."
      ],
      [
        "Administrative changes",
        "The Next.js dashboard gives authorised staff control over supported content, promotions and reward settings. NestJS coordinates the application data and integrations, with MongoDB providing persistence. A change to a promotion can take effect without a native binary update."
      ],
      [
        "Community and communication",
        "S3 supports the branded video library. OneSignal delivers supported notifications, while referral links take an invited customer into the app. These features share the mobile shell with shopping and rewards."
      ]
    ],
    "references": [
      [
        "Actively Black loyalty programme",
        "https://activelyblack.com/pages/loyalty"
      ]
    ]
  },
  "manasprint": {
    "name": "Manasprint",
    "kind": "UPSC learning platform",
    "intro": "A study app that schedules revision, tracks exam attempts and manages access to paid courses across iOS and Android.",
    "overview": [
      "Manasprint is an Android and iOS learning platform for UPSC candidates. Students can practise with flashcards, daily quizzes, mock exams and previous years’ questions. A revision schedule uses the learner’s recall ratings and the material unlocked by their plan.",
      "Students can track their progress, earn badges and compare results on leaderboards. The Laravel backend also supports mobile purchases and subscriptions. Administrators use a web portal to import learning material, manage plans and review student activity."
    ],
    "role": "I led backend development for the student application and the administration portal. I designed most of the Laravel APIs, the database structure and the business rules for assessments and subscriptions. I also worked on the queries those APIs run when students retrieve content or review progress.",
    "domain": "Education technology",
    "status": "Live on iOS and Android",
    "tags": [
      "Laravel",
      "PHP",
      "MySQL",
      "Laravel Passport",
      "OAuth 2.0",
      "RevenueCat",
      "React Native",
      "AWS S3"
    ],
    "url": "https://play.google.com/store/apps/details?id=com.manasprint&hl=en_IN",
    "urlLabel": "View on Google Play",
    "image": "manas.jpg",
    "alt": "Manasprint mobile dashboard with Daily Hunt and subject-based learning activities.",
    "need": "A learner who buys a subject plan expects the right lessons to open in the app. A support agent investigating a locked lesson needs to see the purchase, the plan and its dates. Meanwhile, the content team needs to publish new material without asking a developer to update the app.",
    "problem": [
      "An active subscription does not explain every locked screen. A student might own a different subject, be waiting for a scheduled lesson or be inside the waiting period for a repeat test. Treating all three cases as a payment issue would send support looking in the wrong place.",
      "Content volume creates a separate constraint. The same application has to serve large sets of flashcards and questions, store individual attempts and produce reports and rankings. A simple request to open a quiz should stay responsive as previous attempts accumulate."
    ],
    "solution": "The Laravel service manages access, practice history and assessment rules. The student app reads from it, and the admin portal gives staff a view of the underlying records. RevenueCat supplies purchase information from the mobile stores.",
    "built": [
      "Passport-based authentication for mobile API access and student account management.",
      "RevenueCat purchase validation and webhook processing for Android and iOS subscriptions.",
      "An admin view that brings purchase history, plan details, activity, renewal and expiry dates together for support staff.",
      "A progressive exam retry scheduler that retains earlier attempts and increases the waiting period as the attempt count grows.",
      "Endpoints for quizzes, badges, individual progress and administrative reporting."
    ],
    "technical": "The React Native app uses Laravel REST endpoints. Passport handles OAuth authentication, MySQL holds application records and S3 stores learning resources.",
    "outcome": [
      "Manasprint is available on Android and iOS. A student can practise, review answers and see progress in the same application.",
      "When a learner asks about access, staff can check the actual plan and purchase dates. The content team can also update lessons independently of the mobile release schedule."
    ],
    "flowTitle": "From an in-app purchase to a lesson",
    "flow": [
      [
        "Choose a plan",
        "The student selects a subject or a combined plan and completes the purchase through the relevant mobile store."
      ],
      [
        "Validate the purchase",
        "RevenueCat checks the purchase and sends a subscription event to the Laravel backend."
      ],
      [
        "Update the record",
        "The webhook handler updates the plan and subscription information in MySQL. Staff can inspect the purchase from the administration panel."
      ],
      [
        "Check access",
        "The learning API uses the updated plan to determine which paid material the student can open. The student’s study history continues to govern revision and exam retries."
      ]
    ],
    "engineering": [
      [
        "Revision and exam retries",
        "A flashcard rating describes how easily the learner recalled the answer. A difficult card can return for more practice. An exam retry follows a separate rule based on prior attempts. Keeping those decisions distinct lets the learner continue revising while a retake is unavailable."
      ],
      [
        "Getting content into the app",
        "Administrators import spreadsheets, validate the entries and organise questions by subject and topic. They can then associate material with learning plans. Routine content changes happen through the portal without an app release."
      ],
      [
        "Reading large question sets",
        "I worked on query efficiency and caching for content-heavy requests. The key distinction is between learning material used by many people and an individual’s latest progress, which can change with every attempt."
      ]
    ],
    "references": [
      [
        "Manasprint on the App Store",
        "https://apps.apple.com/in/app/manasprint/id6670753829"
      ]
    ]
  },
  "ai-study-buddy": {
    "name": "AI Study Buddy",
    "kind": "Interactive learning product",
    "intro": "AI-assisted subject practice designed for students in classes 1–12.",
    "overview": "AI Study Buddy gives students in classes 1–12 a web workspace for independent study. The dashboard brings together chat sessions, quizzes and flashcards.",
    "role": "AI integration and product development",
    "domain": "Learning technology",
    "status": "Private product",
    "tags": [
      "AI APIs",
      "Web Application",
      "Learning",
      "Prompt Workflows"
    ],
    "image": "ai-study-buddy.png",
    "alt": "Study dashboard with chat sessions, quizzes, flashcards and study progress.",
    "need": "Students need ways to ask about a topic, test their understanding and revisit it later.",
    "problem": "An explanation alone gives a student little opportunity to practise recall or check what they understood.",
    "solution": "The platform offers multiple ways to practise a subject, with AI-assisted activities accessible from the study dashboard.",
    "built": [
      "AI integrations for interactive subject practice.",
      "Prompt-based learning activities in the web application."
    ],
    "technical": "The web application uses prompts to request study content from AI APIs. The interface organises learning activities by format.",
    "outcome": "Students can move between a conversation, a quiz and flashcards while studying at their own pace."
  },
  "copyartwork": {
    "name": "CopyArtwork",
    "kind": "Web & mobile artwork production",
    "intro": "CopyArtwork helps businesses order production-ready artwork, work directly with designers and manage billing from one account.",
    "overview": [
      "CopyArtwork connects print shops, embroidery businesses and promotional product suppliers with a professional artwork team. Customers use the website or the iOS and Android apps to send their files and instructions, approve prices and follow a job through production.",
      "The Manage Jobs area keeps each order’s progress, revisions and finished files together. Customers can download the work, contact the team and request corrections from the same account. Standard jobs typically take about one business day. Selected services also offer rush delivery.",
      "The service covers vector conversion, embroidery digitising, colour separation and custom design. Customers can also create an image with CopyArtwork AI and submit it to the team for production. The platform handles both individual orders and recurring billing, with invoice transfers to QuickBooks Online."
    ],
    "role": "I maintained the live Core PHP platform and built the Laravel backend for the mobile apps. I was responsible for API design, authentication, order and payment processing, the OpenAI integration, QuickBooks synchronisation and production support on AWS.",
    "domain": "Print, embroidery & promotional products",
    "status": "Live on web, iOS and Android",
    "tags": [
      "Core PHP",
      "Laravel",
      "MySQL",
      "React Native",
      "OpenAI",
      "Stripe",
      "QuickBooks Online",
      "OAuth 2.0",
      "Queues",
      "AWS"
    ],
    "url": "https://www.copyartwork.com/",
    "urlLabel": "Visit live product",
    "image": "copyartwork.png",
    "alt": "Copyartwork website with artwork services and pricing.",
    "need": [
      "Businesses placing repeat orders need a reliable way to match the right file with the right instructions, price and approval. A custom quote must reach the customer before a designer starts work. After delivery, a correction needs to stay with the job it belongs to.",
      "The business also wanted customers to use their existing accounts and order history on mobile. The production team needed to keep working from the same records while the app, AI assistant and accounting integration were added."
    ],
    "problem": [
      "The Core PHP website was already processing orders. The Laravel mobile backend had to work with its existing MySQL database while preserving customer data, billing arrangements and past jobs. A change made on a phone had to be visible to the team handling the order on the web.",
      "Artwork submissions vary in size and format. The application had to validate large files, retain detailed instructions and support several pricing and turnaround options. It also needed to accept AI-generated images as inputs to the same production process.",
      "Invoice transfers introduced a separate reliability issue. A slow response or failure from QuickBooks could hold up an order if the customer request waited for accounting to finish. The finance team needed to identify failed transfers and reconcile them later."
    ],
    "solution": [
      "I extended the existing production database for the Laravel mobile APIs. The website and mobile apps share customer and order records, so a quote approved on a phone belongs to the same job that the artwork team sees on the website.",
      "Manage Jobs gives customers a single place to follow the work from quotation through correction. I kept accounting separate from the checkout request by sending invoice work to a background queue."
    ],
    "built": [
      "Mobile REST APIs for existing customer accounts, artwork submissions, order tracking, quote approvals and corrections.",
      "An OpenAI image assistant that lets web and mobile customers describe, generate and refine artwork. They can download the image or send it directly to the production team.",
      "Payment handling for artwork orders, including Stripe where the customer’s billing arrangement uses it.",
      "A QuickBooks Online integration with scheduled queue workers, retries and an audit record of invoice transfers.",
      "Administrative reports with filters and Excel exports for reviewing financial records and resolving discrepancies.",
      "Improvements to database queries, file upload checks, API performance, server configuration and production monitoring on AWS."
    ],
    "technical": "Core PHP serves the existing website. The React Native apps use Laravel APIs. Both backends read and update the same MySQL records for customer accounts, approvals, order history and delivery.",
    "outcome": [
      "Existing customers can use the same account on the website and mobile apps to place orders, approve quotations, retrieve files and request corrections. Their previous jobs remain available.",
      "Customers can take a generated concept into professional vector conversion, embroidery digitising or custom editing without starting a separate order process elsewhere.",
      "Invoice transfers run independently of checkout. The finance team can trace failed records through the audit history, review retries and reconcile outstanding invoices."
    ],
    "flowTitle": "How an artwork order works",
    "flow": [
      [
        "Select the service",
        "Choose the required output, such as a vector logo, an embroidery file or separate colour layers. Other options include clipping paths, background removal and custom design."
      ],
      [
        "Supply files and instructions",
        "Attach artwork and references, describe the production requirements and choose an available turnaround. A concept created with CopyArtwork AI can also enter this process."
      ],
      [
        "Approve custom pricing",
        "If the request falls outside standard pricing, the team prepares a quote. The customer reviews the amount and approves it before production starts."
      ],
      [
        "Prepare the artwork",
        "Designers work from the submitted files and instructions. The customer follows the job’s status in Manage Jobs."
      ],
      [
        "Review the delivery",
        "The customer downloads the finished files and checks them against the brief. If anything needs changing, they can send a correction request on the original order."
      ],
      [
        "Apply the billing arrangement",
        "The customer’s plan determines how and when the order is charged. Once the order becomes billable, its invoice details enter the accounting process."
      ]
    ],
    "engineering": [
      [
        "Web and mobile order handling",
        "A submission from either client reaches the production team with its files and job instructions. Designers prepare the deliverables against that record. Customers can collect the files in Manage Jobs, update their account or contact the artwork team from their phone."
      ],
      [
        "Per-order and monthly billing",
        "Occasional customers can pay for individual jobs. Businesses with recurring work can choose a monthly package. The payment arrangement controls the timing and method of collection. Approving a custom quote confirms the price, while payment processing and invoice synchronisation are separate operations."
      ],
      [
        "QuickBooks Online integration",
        "OAuth 2.0 authorises access to the accounting account. I used background processing so the customer can complete an order without waiting for the external invoice request. The following steps show how a transfer reaches the finance team."
      ]
    ],
    "references": [
      [
        "Ordering and corrections FAQ",
        "https://copyartwork.com/faq"
      ],
      [
        "CopyArtwork AI",
        "https://www.copyartwork.com/services/copyartwork-ai"
      ]
    ],
    "accounting": [
      [
        "Identify a billable order",
        "The applicable pricing arrangement determines when invoice information is ready to transfer."
      ],
      [
        "Queue the invoice",
        "The application schedules the transfer separately from the customer’s order or payment request."
      ],
      [
        "Send to QuickBooks",
        "A worker uses the authorised connection to synchronise the invoice information with QuickBooks Online."
      ],
      [
        "Record and retry failures",
        "The integration logs the result. Scheduled workers retry unsuccessful transfers and preserve the history for review."
      ],
      [
        "Reconcile the records",
        "Administrators filter the records, check discrepancies against the order and use the reporting and export tools to resolve outstanding items."
      ]
    ]
  },
  "health-wealth": {
    "name": "Health Wealth",
    "kind": "Healthcare platform",
    "intro": "A patient-facing platform for discovering doctors and booking appointments.",
    "overview": "Health Wealth helps patients explore health services, review doctor profiles and book appointments online.",
    "role": "Web application development",
    "domain": "Healthcare",
    "status": "Product work",
    "tags": [
      "Laravel",
      "Healthcare",
      "Scheduling",
      "Web Application"
    ],
    "image": "healthwealth.png",
    "alt": "Health Wealth landing page with healthcare information and appointment options.",
    "need": "Patients need to understand which services are available and choose a doctor before booking.",
    "problem": "The booking process needs to carry a patient from general service information to a specific doctor and appointment.",
    "solution": "The web application connects doctor discovery with appointment scheduling.",
    "built": [
      "Pages for health services and doctor profiles.",
      "Online appointment booking in Laravel."
    ],
    "technical": "Laravel supports the patient-facing pages and the scheduling functionality in the same web application.",
    "outcome": "Patients can review a doctor’s profile and book an appointment through the same website."
  },
  "chat-app": {
    "name": "Chat App",
    "kind": "Real-time communication",
    "intro": "A responsive full-stack application for instant user-to-user messaging.",
    "overview": "Chat App is a responsive messaging application. A conversation list sits alongside the active thread so users can switch between chats.",
    "role": "Full-stack development",
    "domain": "Communication",
    "status": "Product work",
    "tags": [
      "Laravel",
      "Vue.js",
      "Real-time Messaging",
      "Full Stack"
    ],
    "image": "chatapp.png",
    "alt": "Chat application with a conversation list and an open message thread.",
    "need": "People need to exchange messages and follow replies as they arrive.",
    "problem": "The interface has to show new messages in the correct thread while users move between conversations.",
    "solution": "A responsive chat view connects each conversation to the messaging backend and shows incoming replies in the active thread.",
    "built": [
      "Laravel backend functionality for sending and receiving messages.",
      "A Vue.js interface for navigating conversations and reading replies."
    ],
    "technical": "Laravel handles messaging on the server. Vue.js renders the conversation list and updates the active chat as messages arrive.",
    "outcome": "Two users can exchange messages in real time and revisit their conversations in the same interface."
  },
  "wheresmyjob": {
    "name": "WheresMyJob",
    "kind": "Production management for print shops",
    "domain": "Print & apparel",
    "status": "Live web platform",
    "intro": "A shared job record follows each order from the first quotation through artwork approval, production and pickup.",
    "overview": [
      "WheresMyJob is a web application for print, embroidery, signage and apparel shops. Each job brings together customer information, quantities, deadlines, artwork, instructions, production status and shipping or collection details.",
      "Sales staff, designers and operators work from the same job record. Linked brokers and vendors can see the files and updates shared with them. A completed job retains its activity history for repeat orders. The web application runs in desktop and mobile browsers."
    ],
    "need": "A shop can complete work in-house, send part of an order to a vendor or fulfil work for a broker. The business needs to follow each of those arrangements without giving an outside partner access to every customer, file and employee in its workspace.",
    "problem": [
      "Consider a shop that sells a uniform order and sends the embroidery to a partner. A customer approves a revised logo after the first proof has already circulated. The production team needs to find the approved file, and the broker needs to know whether the change has reached the job.",
      "The live web application already held historical records. Adding mobile access meant supporting new API requests while existing users continued to edit jobs. Replacing the schema or copying the entire order history into another system would make the transition harder to verify."
    ],
    "solution": "The platform links participating business accounts around the job they share. Employees work within their own company workspace. The partner relationship determines which files and status updates are available across the two businesses.",
    "role": "I developed backend modules for the Laravel website and built the backend for mobile clients. I was responsible for extending the existing data model, implementing access checks and connecting order and production operations to payment and notification services.",
    "built": [
      "New MySQL tables and relationships that extend the live database while preserving compatibility with the web application.",
      "JWT authentication, session handling and role checks for mobile requests.",
      "REST endpoints for orders, customer information, production progress and notifications.",
      "Stripe payment integrations and Firebase Cloud Messaging for customer communication.",
      "Query improvements for backend operations that read from the growing job history."
    ],
    "technical": "Web and mobile clients use the same production records. The Laravel application runs on AWS and exposes operations through authenticated endpoints.",
    "outcome": [
      "Office staff and operators can follow the same job through production and look up the handoff later. Linked partners can review the information relevant to their part of the order.",
      "The mobile backend extends the existing system while the web product continues to serve shops and their historical jobs."
    ],
    "tags": [
      "Laravel",
      "PHP",
      "MySQL",
      "JWT",
      "Stripe",
      "Firebase Cloud Messaging",
      "AWS"
    ],
    "image": "wheresmyjob.png",
    "alt": "WheresMyJob dashboard with production counts, recent activity and weekly productivity.",
    "url": "https://www.wheresmyjob.com/",
    "urlLabel": "Visit live product",
    "flowTitle": "Following a print order across two shops",
    "flow": [
      [
        "Quote and schedule",
        "The front office records the customer, items, quantities and deadline. Once work proceeds, the job becomes part of the shop’s schedule."
      ],
      [
        "Review the proof",
        "The artwork team attaches files for review. Instructions and the relevant proof travel with the job into production."
      ],
      [
        "Assign production",
        "The shop handles the work internally or associates it with a linked partner. Each business can review the shared job from its own workspace."
      ],
      [
        "Record the handoff",
        "Staff arrange shipping, delivery or collection. For eligible pickups and deliveries, tablet sign-out can capture a time, signature and photograph."
      ],
      [
        "Retain the history",
        "The completed record remains available for follow-up questions and repeat orders."
      ]
    ],
    "engineering": [
      [
        "Identity and permission are separate questions",
        "A token identifies the signed-in user. The application still needs to determine what that employee can do and which business owns the job. A linked vendor may need the approved proof for one order without needing access to the broker’s remaining customers."
      ],
      [
        "Access on the production floor",
        "A shop using the QR label feature can scan a label to open job information from a mobile device. The tablet sign-out feature addresses a later question, recording the physical handoff when goods leave the shop."
      ],
      [
        "Web access and mobile APIs",
        "The responsive website already works in a phone browser. The mobile backend adds an API surface for dedicated clients. Those are separate delivery milestones, and the public product materials describe native apps as still in development."
      ]
    ],
    "references": [
      [
        "Product screenshots",
        "https://www.wheresmyjob.com/screenshots"
      ]
    ]
  }
};
