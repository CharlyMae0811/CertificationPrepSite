// Quiz question bank — AWS Certified AI Business Strategist (AIB-C01)
const quizQuestions = [
  // DEMO: AI-generated practice questions written for this demo (source "ai", example true).
  // No real exam, course or practice-test questions are included.
  {"q": "A board member asks how machine learning differs from traditional software. Which answer is correct?", "options": ["Machine learning needs no data", "Machine learning learns patterns from data instead of following rules that people wrote by hand", "Machine learning always gives the same answer as a rule-based system", "Machine learning only works for images"], "correct": 1, "section": "a", "group": "concepts", "related": "AI Fundamentals", "domain": "d1", "explanation": "Traditional software follows explicit rules. A machine learning model derives its behavior from examples.", "source": "ai", "example": true},
  {"q": "An executive hears the terms AI, machine learning and generative AI used as if they were the same. How do they relate?", "options": ["They are three unrelated fields", "Generative AI is the broadest term and contains AI", "Machine learning is a subset of AI, and generative AI is a subset of machine learning that creates new content", "AI is a subset of machine learning"], "correct": 2, "section": "a", "group": "concepts", "related": "AI Fundamentals", "domain": "d1", "explanation": "The terms are nested: AI is the widest, machine learning sits inside it, and generative AI is one kind of machine learning.", "source": "ai", "example": true},
  {"q": "A retailer wants one model that can draft product texts, summarize reviews and answer customer questions. Which kind of model fits?", "options": ["A foundation model", "A linear regression model", "A rule engine", "A spreadsheet macro"], "correct": 0, "section": "a", "group": "concepts", "related": "Foundation Models and GenAI", "domain": "d1", "explanation": "Foundation models are pretrained on broad data and can handle many language tasks without a separate model per task.", "source": "ai", "example": true},
  {"q": "Which business task is a typical fit for generative AI?", "options": ["Calculating payroll taxes exactly", "Enforcing a fixed approval limit", "Sorting invoices by date", "Drafting a first version of marketing copy for a human to review"], "correct": 3, "section": "a", "group": "concepts", "related": "Foundation Models and GenAI", "domain": "d1", "explanation": "Generative AI is strong at producing drafts of text and other content. Exact, rule-bound calculations belong in conventional software.", "source": "ai", "example": true},
  {"q": "A team gets vague answers from an AI assistant. Which change to the prompt usually improves the result first?", "options": ["Make the prompt shorter and more general", "Give clear instructions with context, the intended audience and the desired output format", "Ask the same question five times", "Remove all background information"], "correct": 1, "section": "a", "group": "concepts", "related": "Prompt Engineering", "domain": "d1", "explanation": "Specific instructions and context steer the model. This costs nothing compared with customizing a model.", "source": "ai", "example": true},
  {"q": "A manager adds two sample answers in the company's tone of voice to a prompt so that the model imitates the style. What is this technique called?", "options": ["Fine-tuning", "Retrieval Augmented Generation", "Few-shot prompting", "Model distillation"], "correct": 2, "section": "a", "group": "concepts", "related": "Prompt Engineering", "domain": "d1", "explanation": "Few-shot prompting places examples in the prompt. The model itself is not changed.", "source": "ai", "example": true},
  {"q": "A company wants an AI system that can take a customer request, look up the order, decide on a refund within limits and trigger it in the billing system. Which concept describes this?", "options": ["An AI agent that plans steps and uses tools", "A static FAQ page", "An embeddings model", "A dashboard"], "correct": 0, "section": "a", "group": "concepts", "related": "AI Agents", "domain": "d1", "explanation": "Agents break a goal into steps and call tools or APIs to act, within the limits they are given.", "source": "ai", "example": true},
  {"q": "An operations lead plans to let an AI agent approve supplier payments on its own. Which control matters most from a business view?", "options": ["A longer prompt", "A more creative model setting", "A larger context window", "Clear limits on what the agent may do, with human approval above a threshold"], "correct": 3, "section": "a", "group": "concepts", "related": "AI Agents", "domain": "d1", "explanation": "Agents act, so they need bounded permissions and human approval for high-impact actions.", "source": "ai", "example": true},
  {"q": "A company has a strong general model but needs it to use its specialist legal vocabulary consistently. It has thousands of approved example documents. Which option customizes the model itself?", "options": ["Prompt engineering", "Fine-tuning", "A larger monitor", "A new dashboard"], "correct": 1, "section": "a", "group": "concepts", "related": "Fine-Tuning", "domain": "d1", "explanation": "Fine-tuning trains the model further on the company's examples. It costs more than prompting, so it follows after simpler options were tried.", "source": "ai", "example": true},
  {"q": "A CFO asks why the bill for a generative AI pilot depends on how long the documents are. What explains this?", "options": ["Models are billed per user seat only", "Models are billed per page printed", "Usage is measured in tokens, the pieces of text that go into and come out of the model", "Longer documents need a new license"], "correct": 2, "section": "a", "group": "concepts", "related": "Tokens and Context Windows", "domain": "d1", "explanation": "On-demand pricing counts input and output tokens, so longer prompts and answers cost more.", "source": "ai", "example": true},
  {"q": "An assistant fails when a user uploads a very long report in one go. Which model limit is the cause?", "options": ["The context window", "The training budget", "The number of users", "The data retention period"], "correct": 0, "section": "a", "group": "concepts", "related": "Tokens and Context Windows", "domain": "d1", "explanation": "The context window caps how much text a model can consider in one request.", "source": "ai", "example": true},
  {"q": "A company holds sales figures in database tables and customer feedback in free-text emails. How are these two kinds of data classified?", "options": ["Both are structured data", "Both are unstructured data", "The tables are unstructured, the emails are structured", "The tables are structured, the emails are unstructured"], "correct": 3, "section": "a", "group": "concepts", "related": "Structured vs Unstructured Data", "domain": "d1", "explanation": "Structured data fits rows and columns. Free text, images and audio are unstructured.", "source": "ai", "example": true},
  {"q": "A demand forecast was accurate at launch and has become steadily less accurate after customer habits changed. What is happening?", "options": ["The model is being fine-tuned", "Model drift", "The context window is full", "Prompt injection"], "correct": 1, "section": "a", "group": "concepts", "related": "Model Drift and Monitoring", "domain": "d1", "explanation": "Drift means the real world has moved away from the data the model was trained on, so its accuracy falls over time.", "source": "ai", "example": true},
  {"q": "A business owner wants to make sure a deployed model keeps delivering value. Which TWO practices support this? (Select TWO.)", "options": ["Monitor the model's accuracy and the business KPI over time", "Define when the model is reviewed or retrained", "Assume the model stays accurate once it is launched", "Stop collecting feedback after go-live", "Remove the model owner"], "correct": [0, 1], "section": "a", "group": "concepts", "related": "Model Drift and Monitoring", "domain": "d1", "explanation": "Models need ongoing monitoring and a defined response when performance falls.", "source": "ai", "example": true, "type": "multi"},
  {"q": "Which statement about training and inference is correct?", "options": ["Inference creates the model, training uses it", "Both happen only once", "Training creates the model from data, inference is the model answering requests afterwards", "Training is free and inference is not"], "correct": 2, "section": "a", "group": "concepts", "related": "Training and Inference", "domain": "d1", "explanation": "Training is the learning phase. Inference is the use of the trained model, and its cost recurs with every request.", "source": "ai", "example": true},
  {"q": "A company wants to use foundation models from several providers through one managed AWS service, without running infrastructure. Which service fits?", "options": ["Amazon Bedrock", "AWS Marketplace", "AWS Budgets", "Amazon S3"], "correct": 0, "section": "s1", "group": "services", "related": "Amazon Bedrock", "domain": "d1", "explanation": "Bedrock offers foundation models from Amazon and other providers through one API.", "source": "ai", "example": true},
  {"q": "A CEO announces: 'We need an AI project this year.' What should the strategy team ask first?", "options": ["Which model is the largest?", "Which vendor is cheapest?", "How many data scientists can we hire?", "Which business problem are we trying to solve, and how will we measure success?"], "correct": 3, "section": "b", "group": "concepts", "related": "AI Strategy and Business Value", "domain": "d2", "explanation": "AI initiatives should start from a business outcome, not from the technology.", "source": "ai", "example": true},
  {"q": "A company lists 30 AI ideas. Which statement describes an AI strategy that is aligned with the business?", "options": ["Every idea is funded equally", "Each funded initiative is linked to a business objective and has an owner and a success measure", "The ideas are chosen by the newest technology", "The IT department decides alone"], "correct": 1, "section": "b", "group": "concepts", "related": "AI Strategy and Business Value", "domain": "d2", "explanation": "Alignment means each initiative supports a stated objective and has clear ownership and measures.", "source": "ai", "example": true},
  {"q": "Which TWO are examples of business value from an AI initiative? (Select TWO.)", "options": ["Lower handling time per support case", "Higher conversion rate in the online shop", "A larger model than the competitor's", "More GPUs in the data center", "A longer project plan"], "correct": [0, 1], "section": "b", "group": "concepts", "related": "AI Strategy and Business Value", "domain": "d2", "explanation": "Value shows in business results such as cost, revenue and customer experience, not in the size of the technology.", "source": "ai", "example": true, "type": "multi"},
  {"q": "A support team wants to prove that an AI assistant reduces handling time. What must exist before the pilot starts?", "options": ["A press release", "A larger team", "A baseline measurement of the current handling time", "A second assistant"], "correct": 2, "section": "b", "group": "concepts", "related": "Baseline Metrics", "domain": "d2", "explanation": "Without a baseline there is nothing to compare the result with.", "source": "ai", "example": true},
  {"q": "After a pilot, the team reports: 'Users like the tool.' The sponsor wants evidence of impact. What is missing?", "options": ["A comparison of the agreed KPI before and after the pilot", "A larger model", "More training sessions", "A new logo"], "correct": 0, "section": "b", "group": "concepts", "related": "Baseline Metrics", "domain": "d2", "explanation": "Impact is shown by the change in a defined metric against its baseline.", "source": "ai", "example": true},
  {"q": "A project's metric is 'number of prompts sent per day'. Why is this a weak success measure?", "options": ["It is hard to count", "It needs special software", "It is too expensive to collect", "It measures activity, not a business outcome"], "correct": 3, "section": "b", "group": "concepts", "related": "Baseline Metrics", "domain": "d2", "explanation": "Usage shows adoption, but success should be tied to outcomes such as time saved or errors avoided.", "source": "ai", "example": true},
  {"q": "A finance team builds the business case for an AI document-processing project. Which costs belong in the total cost?", "options": ["Only the model usage fees", "Model usage, integration, data preparation, change management and ongoing operation", "Only the consultant's invoice", "Only the hardware"], "correct": 1, "section": "b", "group": "concepts", "related": "AI ROI Frameworks", "domain": "d2", "explanation": "Total cost of ownership includes the work around the model, which is often larger than the model usage itself.", "source": "ai", "example": true},
  {"q": "A project costs 200,000 per year and saves 500,000 per year in manual work. What is its annual return on investment?", "options": ["40%", "250%", "150%", "60%"], "correct": 2, "section": "b", "group": "concepts", "related": "AI ROI Frameworks", "domain": "d2", "explanation": "ROI is the net benefit divided by the cost: (500,000 - 200,000) / 200,000 = 150%.", "source": "ai", "example": true},
  {"q": "Which TWO benefits are harder to express in money but still belong in an AI business case? (Select TWO.)", "options": ["Higher employee satisfaction", "Faster decisions", "The invoice total", "The license fee", "The hardware price"], "correct": [0, 1], "section": "b", "group": "concepts", "related": "AI ROI Frameworks", "domain": "d2", "explanation": "Intangible benefits should be listed and estimated where possible, next to the measurable savings.", "source": "ai", "example": true, "type": "multi"},
  {"q": "A company can fund only three of twelve AI ideas. Which method gives a defensible selection?", "options": ["Score each idea by business value and by feasibility, then pick the best combination", "Pick the three with the most impressive demos", "Pick the ideas of the most senior managers", "Pick at random"], "correct": 0, "section": "b", "group": "concepts", "related": "Initiative Prioritization", "domain": "d2", "explanation": "A value-versus-feasibility assessment makes the trade-offs visible and comparable.", "source": "ai", "example": true},
  {"q": "An idea has very high potential value, but the required data does not exist yet and will take two years to collect. How should it be treated in this year's portfolio?", "options": ["Start it at once with full budget", "Cancel it for good", "Hand it to a vendor without a plan", "Rank it lower for now and invest in the data foundation first"], "correct": 3, "section": "b", "group": "concepts", "related": "Initiative Prioritization", "domain": "d2", "explanation": "High value with low feasibility is a later candidate. The missing prerequisite is the thing to work on now.", "source": "ai", "example": true},
  {"q": "Which idea is the best candidate for a first AI project in a company with little AI experience?", "options": ["A fully autonomous pricing system for all products", "A summary tool for internal meeting notes with a clear owner and low risk", "An AI that makes hiring decisions without review", "A medical diagnosis tool"], "correct": 1, "section": "b", "group": "concepts", "related": "Initiative Prioritization", "domain": "d2", "explanation": "A first project should be valuable, feasible and low in risk, so that the organization can learn safely.", "source": "ai", "example": true},
  {"q": "Two competitors use the same public foundation model. Which factor can still give one of them a lasting advantage?", "options": ["A longer prompt", "A different logo", "Its own proprietary data and the way AI is built into its processes", "A newer laptop fleet"], "correct": 2, "section": "b", "group": "concepts", "related": "AI Competitive Advantage", "domain": "d2", "explanation": "Models are widely available. Unique data and integration into the business are much harder to copy.", "source": "ai", "example": true},
  {"q": "A company considers building its own foundation model from scratch to 'own the technology'. For most companies, what is the more sensible path?", "options": ["Use existing models and differentiate through data, customization and use cases", "Build a model from scratch whatever the cost", "Wait ten years", "Ban AI"], "correct": 0, "section": "b", "group": "concepts", "related": "AI Competitive Advantage", "domain": "d2", "explanation": "Training a foundation model is very expensive. Most of the business value comes from applying existing models well.", "source": "ai", "example": true},
  {"q": "A team runs a small pilot with unpredictable, low usage on Amazon Bedrock. Which pricing approach fits this phase?", "options": ["A multi-year capacity commitment", "A dedicated cluster", "Provisioned Throughput for peak load", "On-demand, pay-per-use pricing"], "correct": 3, "section": "s1", "group": "services", "related": "Amazon Bedrock", "domain": "d2", "explanation": "On-demand pricing has no commitment, which suits pilots. Committed capacity makes sense once the volume is steady and predictable.", "source": "ai", "example": true},
  {"q": "A company needs a ready-made AI solution from a software vendor and wants to buy it through its existing AWS account and billing. Where should it look?", "options": ["AWS Artifact", "AWS Marketplace", "Amazon S3", "AWS CloudTrail"], "correct": 1, "section": "s1", "group": "services", "related": "AWS Marketplace", "domain": "d2", "explanation": "AWS Marketplace is the catalog for third-party software, models and data, billed through the AWS account.", "source": "ai", "example": true},
  {"q": "A procurement lead asks what the advantage of buying AI software through AWS Marketplace is. Which answer is correct?", "options": ["The software is always free", "No contract is needed", "Purchasing and billing are consolidated with the existing AWS agreement, which shortens procurement", "The vendor is replaced by AWS"], "correct": 2, "section": "s1", "group": "services", "related": "AWS Marketplace", "domain": "d2", "explanation": "Marketplace purchases appear on the AWS bill and use standardized terms, which usually speeds up procurement.", "source": "ai", "example": true},
  {"q": "A strategy team decides whether to buy an AI capability or build it. Which TWO factors point toward buying? (Select TWO.)", "options": ["The capability is a commodity that many vendors offer", "The company needs it quickly and lacks specialist skills", "The capability is the core of the company's differentiation", "The company has unique data and a strong ML team for it", "No vendor offers anything similar"], "correct": [0, 1], "section": "b", "group": "concepts", "related": "AI Strategy and Business Value", "domain": "d2", "explanation": "Buy what is common and urgent. Build what differentiates the business and where the company has the data and skills.", "source": "ai", "example": true, "type": "multi"},
  {"q": "A use case owner says the project will 'transform the business'. Which question turns this into something that can be tested?", "options": ["Which KPI will change, by how much, and by when?", "Which model family is used?", "How many slides does the plan have?", "Who built the demo?"], "correct": 0, "section": "b", "group": "concepts", "related": "AI Strategy and Business Value", "domain": "d2", "explanation": "A measurable target with a time frame makes the claim testable.", "source": "ai", "example": true},
  {"q": "A company wants one group that sets AI policies, reviews high-risk use cases and has members from legal, security, business and technology. What should it establish?", "options": ["A larger data center", "A marketing campaign", "A hackathon", "A cross-functional AI governance board"], "correct": 3, "section": "c", "group": "concepts", "related": "AI Governance and Responsible AI", "domain": "d3", "explanation": "Governance needs a body with decision rights and representation from the affected functions.", "source": "ai", "example": true},
  {"q": "Who is accountable for the outcomes of an AI system that a company uses in its lending decisions?", "options": ["The model, because it made the prediction", "The company that deploys and uses the system", "Nobody, because the system is automated", "The cloud provider alone"], "correct": 1, "section": "c", "group": "concepts", "related": "AI Governance and Responsible AI", "domain": "d3", "explanation": "Accountability stays with the organization and its named owners. It cannot be handed over to a model.", "source": "ai", "example": true},
  {"q": "Which TWO belong to the commonly named dimensions of responsible AI? (Select TWO.)", "options": ["Fairness", "Transparency", "Maximum model size", "Lowest possible cost", "Fastest release date"], "correct": [0, 1], "section": "c", "group": "concepts", "related": "Responsible AI Dimensions", "domain": "d3", "explanation": "Responsible AI dimensions include fairness, explainability, privacy and security, safety, controllability, robustness, governance and transparency.", "source": "ai", "example": true, "type": "multi"},
  {"q": "A bank can show customers which factors led to a credit decision. Which responsible AI dimension does this serve?", "options": ["Scalability", "Latency", "Explainability", "Elasticity"], "correct": 2, "section": "c", "group": "concepts", "related": "Responsible AI Dimensions", "domain": "d3", "explanation": "Explainability means that people can understand why a system produced an outcome.", "source": "ai", "example": true},
  {"q": "An AI system suggests which insurance claims to reject. The company decides that a trained employee must confirm every rejection. What is this control called?", "options": ["Human in the loop", "Prompt engineering", "Model distillation", "Batch processing"], "correct": 0, "section": "c", "group": "concepts", "related": "Human Oversight and Escalation", "domain": "d3", "explanation": "A human in the loop reviews or approves the AI output before it takes effect.", "source": "ai", "example": true},
  {"q": "A customer chatbot cannot answer a complaint about a billing error and keeps repeating itself. What should the design include?", "options": ["A longer greeting", "A stricter word limit", "More emojis", "A clear escalation path to a human agent"], "correct": 3, "section": "c", "group": "concepts", "related": "Human Oversight and Escalation", "domain": "d3", "explanation": "Systems need defined points where a person takes over, especially when the AI is unsure or the customer is at risk.", "source": "ai", "example": true},
  {"q": "A hiring model was trained on ten years of past decisions and now prefers one group of applicants. At which stage did the bias enter?", "options": ["During billing", "In the training data, which reflects past human decisions", "In the user interface", "In the network"], "correct": 1, "section": "c", "group": "concepts", "related": "Bias Across the AI Lifecycle", "domain": "d3", "explanation": "Historical data carries historical bias, and the model learns it unless it is detected and corrected.", "source": "ai", "example": true},
  {"q": "A company checked its model for bias once, before launch. Why is this not enough?", "options": ["Bias checks are only needed for images", "Launch checks are optional", "Bias can appear later when the data or the user population changes, so it must be monitored during operation", "Bias only exists in training"], "correct": 2, "section": "c", "group": "concepts", "related": "Bias Across the AI Lifecycle", "domain": "d3", "explanation": "Bias can enter in data collection, training, deployment and use, so the checks have to cover the whole lifecycle.", "source": "ai", "example": true},
  {"q": "A European company plans an AI system that screens job applicants. Under a risk-based regulation such as the EU AI Act, how is such a system typically treated?", "options": ["As high risk, with stricter obligations such as documentation, human oversight and risk management", "As minimal risk with no obligations", "As prohibited in all cases", "As outside the scope of regulation"], "correct": 0, "section": "c", "group": "concepts", "related": "AI Regulatory Compliance", "domain": "d3", "explanation": "Systems that affect access to employment fall into the high-risk category of risk-based AI regulation.", "source": "ai", "example": true},
  {"q": "A company operates in several countries with different AI rules. Which approach is the most sustainable?", "options": ["Ignore the rules until a regulator asks", "Follow only the rules of the home country", "Stop all AI projects", "Track the applicable regulations and build the compliance requirements into the governance process"], "correct": 3, "section": "c", "group": "concepts", "related": "AI Regulatory Compliance", "domain": "d3", "explanation": "Compliance is easier when requirements are identified early and checked as part of the normal review process.", "source": "ai", "example": true},
  {"q": "A team is told to 'add governance' two weeks before go-live and finds that key design choices cannot be changed any more. Which principle would have avoided this?", "options": ["Governance after launch", "Governance by design, with requirements considered from the start of the project", "Governance by exception", "No governance for pilots"], "correct": 1, "section": "c", "group": "concepts", "related": "Governance by Design", "domain": "d3", "explanation": "Controls are cheaper and more effective when they are part of the design from the beginning.", "source": "ai", "example": true},
  {"q": "Employees paste customer contracts into a public AI chatbot to get summaries. What is the main risk?", "options": ["Higher electricity cost", "Slower laptops", "Confidential and personal data leaves the company's control", "Shorter summaries"], "correct": 2, "section": "c", "group": "concepts", "related": "Privacy and Data Protection", "domain": "d3", "explanation": "Data sent to an unapproved service may be stored or used outside the company's agreements and legal duties.", "source": "ai", "example": true},
  {"q": "A company only wants to collect the personal data that its AI use case really needs. Which privacy principle is this?", "options": ["Data minimization", "Data duplication", "Data monetization", "Data sprawl"], "correct": 0, "section": "c", "group": "concepts", "related": "Privacy and Data Protection", "domain": "d3", "explanation": "Data minimization limits collection and use to what the purpose requires.", "source": "ai", "example": true},
  {"q": "A governance team sorts AI use cases into risk levels. Which of these use cases carries the highest risk?", "options": ["A tool that suggests email subject lines", "A summary tool for internal meeting notes", "A spelling checker", "A system that decides on medical treatment without human review"], "correct": 3, "section": "c", "group": "concepts", "related": "AI Risk Classification", "domain": "d3", "explanation": "The risk level follows the possible harm to people. Decisions about health without oversight carry the highest risk.", "source": "ai", "example": true},
  {"q": "Why does a company classify its AI use cases by risk?", "options": ["To avoid documenting anything", "To apply stricter controls where the possible harm is higher and lighter ones where it is low", "To delay all projects equally", "To choose the model vendor"], "correct": 1, "section": "c", "group": "concepts", "related": "AI Risk Classification", "domain": "d3", "explanation": "Risk-based governance focuses effort where it matters and keeps low-risk projects moving.", "source": "ai", "example": true},
  {"q": "A company wants an internationally recognized management system standard for AI that it can be certified against. Which standard fits?", "options": ["ISO 9001", "ISO/IEC 27001", "ISO/IEC 42001", "PCI DSS"], "correct": 2, "section": "s2", "group": "services", "related": "ISO/IEC 42001", "domain": "d3", "explanation": "ISO/IEC 42001 defines an AI management system. ISO/IEC 27001 covers information security management.", "source": "ai", "example": true},
  {"q": "A policy says the customer assistant must never give legal advice and must not reveal personal data. Which AWS feature turns this policy into a technical control?", "options": ["Amazon Bedrock Guardrails", "AWS Budgets", "AWS Marketplace", "Amazon S3 Lifecycle rules"], "correct": 0, "section": "s1", "group": "services", "related": "Bedrock Guardrails", "domain": "d3", "explanation": "Guardrails enforce denied topics and sensitive information filters on prompts and responses.", "source": "ai", "example": true},
  {"q": "Before funding AI projects, a company wants to know where it stands on data, skills, technology and governance. What should it carry out?", "options": ["A product launch", "A price comparison of laptops", "A rebranding", "An AI readiness assessment"], "correct": 3, "section": "d", "group": "concepts", "related": "AI Readiness Assessment", "domain": "d4", "explanation": "A readiness assessment shows strengths and gaps across the dimensions that AI projects depend on.", "source": "ai", "example": true},
  {"q": "A readiness assessment shows excellent technology but poor data quality and no data owners. What should the company address first?", "options": ["Buy more technology", "The data foundation, because models depend on reliable and governed data", "Hire a second sponsor", "Launch ten pilots"], "correct": 1, "section": "d", "group": "concepts", "related": "AI Readiness Assessment", "domain": "d4", "explanation": "Weak data limits every AI use case, whatever the quality of the tools.", "source": "ai", "example": true},
  {"q": "A company describes its AI activities as 'a few isolated experiments, no shared standards, no production use'. Where is it on a typical AI maturity model?", "options": ["At the optimizing stage", "At the scaled stage", "At an early, experimental stage", "At the transformed stage"], "correct": 2, "section": "d", "group": "concepts", "related": "AI Maturity Models", "domain": "d4", "explanation": "Maturity models run from ad hoc experiments to AI that is embedded and continuously improved.", "source": "ai", "example": true},
  {"q": "What is the main use of an AI maturity model for a leadership team?", "options": ["To see the current stage and plan the steps to the next one", "To rank employees", "To choose a cloud Region", "To replace the business strategy"], "correct": 0, "section": "d", "group": "concepts", "related": "AI Maturity Models", "domain": "d4", "explanation": "A maturity model gives a shared picture of where the organization is and what the next stage requires.", "source": "ai", "example": true},
  {"q": "An AI program has good technology but stalls: departments do not release people or data, and priorities keep changing. What is most likely missing?", "options": ["A larger model", "A faster network", "More dashboards", "An executive sponsor who sets priorities and removes obstacles"], "correct": 3, "section": "d", "group": "concepts", "related": "Executive Sponsorship and AI Champions", "domain": "d4", "explanation": "Sponsorship provides the mandate, resources and decisions that cross-department change needs.", "source": "ai", "example": true},
  {"q": "A company names respected employees in each department who try AI tools early, help their colleagues and report feedback. What is this role called?", "options": ["External auditors", "AI champions", "Data brokers", "Procurement leads"], "correct": 1, "section": "d", "group": "concepts", "related": "Executive Sponsorship and AI Champions", "domain": "d4", "explanation": "Champions spread adoption from inside the teams and connect them with the central program.", "source": "ai", "example": true},
  {"q": "Employees avoid a new AI assistant because they fear it will be used to cut jobs. What should leadership do?", "options": ["Make its use compulsory without explanation", "Hide the usage figures", "Explain openly how roles will change, involve employees and offer training", "Remove the feedback channel"], "correct": 2, "section": "d", "group": "concepts", "related": "Cultural Barriers to AI", "domain": "d4", "explanation": "Fear and mistrust are cultural barriers. Open communication and involvement address them, pressure does not.", "source": "ai", "example": true},
  {"q": "Which TWO are cultural barriers to AI adoption? (Select TWO.)", "options": ["Fear of job loss", "Distrust of AI results", "A fast network", "A modern data platform", "A signed budget"], "correct": [0, 1], "section": "d", "group": "concepts", "related": "Cultural Barriers to AI", "domain": "d4", "explanation": "Cultural barriers concern attitudes and habits, not technology or funding.", "source": "ai", "example": true, "type": "multi"},
  {"q": "A company rolls out an AI assistant to 5,000 employees. Usage is low because people do not know what to use it for. What helps most?", "options": ["Role-specific training with concrete examples from daily work", "A longer license contract", "A bigger model", "A stricter password policy"], "correct": 0, "section": "d", "group": "concepts", "related": "AI Workforce Development", "domain": "d4", "explanation": "People adopt tools when they see how these help with their own tasks.", "source": "ai", "example": true},
  {"q": "Which workforce plan fits a company that wants to use AI widely?", "options": ["Train only the data scientists", "Train nobody and rely on vendors", "Replace all staff with engineers", "Basic AI literacy for everyone, deeper skills for the roles that build and govern AI"], "correct": 3, "section": "d", "group": "concepts", "related": "AI Workforce Development", "domain": "d4", "explanation": "Broad literacy supports adoption, and specialist skills are needed where AI is built and governed.", "source": "ai", "example": true},
  {"q": "A pilot worked well for one team. Leadership wants to move it to production for the whole company. What must be checked beyond the pilot result?", "options": ["Only the color scheme", "Security, operating cost at full volume, support, monitoring and ownership", "Only the name of the project", "Nothing, because the pilot proved it"], "correct": 1, "section": "d", "group": "concepts", "related": "Pilot to Production Transition", "domain": "d4", "explanation": "Production needs non-functional readiness that a small pilot does not test.", "source": "ai", "example": true},
  {"q": "Many companies have dozens of AI pilots, and few of them reach production. What is a common cause?", "options": ["Pilots are too cheap", "Pilots have too many users", "Pilots start without success criteria, an owner or a plan for production", "Pilots use too little data"], "correct": 2, "section": "d", "group": "concepts", "related": "Pilot to Production Transition", "domain": "d4", "explanation": "Without criteria and a path to production, a pilot stays an experiment.", "source": "ai", "example": true},
  {"q": "A company has scaled one use case and wants to scale ten more without rebuilding everything each time. Which approach supports this?", "options": ["Shared platforms, reusable components and common standards", "A separate tool stack per team", "A new vendor per use case", "No documentation"], "correct": 0, "section": "d", "group": "concepts", "related": "Scaling Methodologies", "domain": "d4", "explanation": "Reuse of platforms, patterns and governance lowers the cost and time of each further use case.", "source": "ai", "example": true},
  {"q": "Which team model helps a large company scale AI while it keeps standards consistent?", "options": ["Every team works alone without contact", "One person approves every prompt", "All AI work is outsourced without oversight", "A central team for platform and standards, with delivery teams in the business units"], "correct": 3, "section": "d", "group": "concepts", "related": "Scaling Methodologies", "domain": "d4", "explanation": "A hub-and-spoke model combines shared standards with delivery that is close to the business.", "source": "ai", "example": true},
  {"q": "Three departments keep their own customer lists with different definitions of 'active customer'. An AI project needs one reliable view. What is the root problem?", "options": ["The model is too small", "Missing data ownership and shared definitions", "The network is too slow", "The prompt is too long"], "correct": 1, "section": "d", "group": "concepts", "related": "Data Strategy and Ownership", "domain": "d4", "explanation": "A data strategy names owners and definitions, so that the data can be trusted and combined.", "source": "ai", "example": true},
  {"q": "Who should own the quality of a business data set, such as the customer master data?", "options": ["Nobody in particular", "An external vendor", "A named owner in the business who is accountable for it", "Whoever used it last"], "correct": 2, "section": "d", "group": "concepts", "related": "Data Strategy and Ownership", "domain": "d4", "explanation": "Clear ownership in the business is the basis of data quality.", "source": "ai", "example": true},
  {"q": "A company plans its AI adoption and wants a structured framework that covers business, people, governance, platform, security and operations. Which AWS framework fits?", "options": ["The AWS Cloud Adoption Framework (AWS CAF)", "The shared responsibility model", "The AWS Pricing Calculator", "AWS Trusted Advisor"], "correct": 0, "section": "s2", "group": "services", "related": "AWS Cloud Adoption Framework (CAF)", "domain": "d4", "explanation": "AWS CAF groups its guidance into six perspectives and has a version for AI, machine learning and generative AI.", "source": "ai", "example": true},
  {"q": "A program lead says: 'Our AI plan is finished, it covers the technology in detail.' Which objection is justified?", "options": ["Technology plans are never needed", "The plan should be longer", "The plan should name a vendor", "A transformation also needs people, process and governance work, not only technology"], "correct": 3, "section": "d", "group": "concepts", "related": "Business Readiness and Transformation", "domain": "d4", "explanation": "AI adoption changes roles and processes. A plan that covers only technology leaves out most of the work.", "source": "ai", "example": true},
  {"q": "A company introduces AI into claims handling. The process stays exactly as before, and the staff ignore the AI suggestions. What was neglected?", "options": ["The server size", "Change management and the redesign of the process around the new capability", "The color of the interface", "The contract length"], "correct": 1, "section": "d", "group": "concepts", "related": "Business Readiness and Transformation", "domain": "d4", "explanation": "Value appears when processes and roles are adapted to use the AI output.", "source": "ai", "example": true}
];

// =============================================
// SECTION A: AI Fundamentals & GenAI Concepts (Domain 1)
// =============================================


// =============================================
// SECTION B: Strategy, KPIs & ROI (Domain 2)
// =============================================


// =============================================
// SECTION C: Governance, Risk & Responsible AI (Domain 3)
// =============================================


// =============================================
// SECTION D: Readiness, Change & Scaling (Domain 4)
// =============================================


// =============================================
// QUIZ ENGINE
// =============================================
const sectionLabels = {
  s1:"1. AWS AI Services", s2:"2. Frameworks & Governance", s3:"3. Pricing & Cost",
  a:"A. AI Fundamentals", b:"B. Strategy & Value", c:"C. Governance & Risk", d:"D. Readiness & Change"
};

let quizDeck = [];
let qIdx = 0;
let correctCount = 0;
let answered = 0;
let currentShuffled = null; // holds shuffled options for current question

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Shuffle options and return {options, correctMapping}
// For single: correct becomes new index
// For multi: correct array becomes new indices
// For order: options stay fixed (dropdowns), no shuffle needed
function shuffleOptions(q) {
  const type = q.type || 'single';
  if (type === 'order') return { options: q.options, correct: q.correct };

  const indices = q.options.map((_, i) => i);
  shuffle(indices);
  const newOptions = indices.map(i => q.options[i]);

  let newCorrect;
  if (type === 'multi') {
    const correctSet = Array.isArray(q.correct) ? q.correct : [q.correct];
    newCorrect = correctSet.map(c => indices.indexOf(c));
  } else {
    const correctIdx = Array.isArray(q.correct) ? q.correct[0] : q.correct;
    newCorrect = indices.indexOf(correctIdx);
  }
  // mapping[displayedIndex] = original option index (used to align optionExplanations)
  return { options: newOptions, correct: newCorrect, mapping: indices };
}

// Per-option explanations ("why right / why wrong"), shown under each option
// after answering when the question provides an optionExplanations array.
// Toggleable and persisted; on by default.
const OPT_EXP_KEY = 'absOptExplanations';
function optExplanationsEnabled() {
  return localStorage.getItem(OPT_EXP_KEY) !== 'off';
}
function renderOptExpChip() {
  const el = document.getElementById('optexp-toggle');
  if (el) el.classList.toggle('on', optExplanationsEnabled());
}
function toggleOptExplanations() {
  localStorage.setItem(OPT_EXP_KEY, optExplanationsEnabled() ? 'off' : 'on');
  renderOptExpChip();
  // Live-update the current question if it has already been answered
  const answeredNow = document.getElementById('qExplanation') &&
    document.getElementById('qExplanation').classList.contains('visible');
  removeOptionExplanations();
  if (answeredNow && quizDeck[qIdx]) renderOptionExplanations(quizDeck[qIdx]);
}
function removeOptionExplanations() {
  document.querySelectorAll('.opt-explanation').forEach(el => el.remove());
}
function renderOptionExplanations(q) {
  if (!q.optionExplanations || !optExplanationsEnabled()) return;
  const type = q.type || 'single';
  if (type === 'order') return; // dropdown UI — per-option notes don't attach cleanly
  document.querySelectorAll('.q-option').forEach((el, i) => {
    const orig = (currentShuffled && currentShuffled.mapping) ? currentShuffled.mapping[i] : i;
    const txt = q.optionExplanations[orig];
    if (!txt) return;
    const d = document.createElement('div');
    d.className = 'opt-explanation';
    d.textContent = txt;
    el.appendChild(d);
  });
}

// Question source toggles (AWS Practice / AI Generated / Dojo), shared by Quiz Me and Mock Exam.
// Questions without an explicit source flag are treated as AI generated.
const SRC_KEY = 'absQuizSourceToggles';
function getSrcToggles() {
  return Object.assign({aws:true, ai:true, udemy:true, github:true}, JSON.parse(localStorage.getItem(SRC_KEY) || '{}'));
}
function sourceAllowed(q) {
  if (window.CertPrepStudy && !CertPrepStudy.allowedByRepetition(q)) return false;
  return getSrcToggles()[q.source || 'ai'] !== false;
}
function renderSrcChips() {
  const t = getSrcToggles();
  ['aws','ai','udemy','github'].forEach(s => {
    const el = document.getElementById('src-' + s);
    if (el) el.classList.toggle('on', t[s] !== false);
  });
}
function toggleSource(s) {
  const t = getSrcToggles();
  t[s] = !t[s];
  localStorage.setItem(SRC_KEY, JSON.stringify(t));
  renderSrcChips();
  // Restart the quiz only on the Quiz Me page (the mock exam applies sources at start)
  if (document.getElementById('sectionFilter') && typeof startQuiz === 'function') startQuiz();
}
document.addEventListener('DOMContentLoaded', renderSrcChips);
document.addEventListener('DOMContentLoaded', renderOptExpChip);

// Topic / domain / format filters are checkbox lists (multi-select.js); any combination works.
function filterAllows(id, value) {
  if (window.MultiSelect) return MultiSelect.allows(id, value);
  const el = document.getElementById(id);
  return !el || el.value === 'all' || el.value === value;
}

function startQuiz() {
  const mode = document.getElementById('modeFilter').value;

  // Step 1: Filter by topic (any combination of sections)
  let filtered = quizQuestions.filter(q => filterAllows('sectionFilter', q.section));

  // Step 1a: Filter by question source toggles
  filtered = filtered.filter(sourceAllowed);

  // Step 1b: Filter by domain
  filtered = filtered.filter(q => filterAllows('domainFilter', q.domain));

  // Step 2: Filter by format
  filtered = filtered.filter(q => filterAllows('formatFilter', q.type || 'single'));

  // Step 3: Filter by mode (using history)
  if (mode !== 'all') {
    const history = JSON.parse(localStorage.getItem('absQuizHistory') || '{}');
    const recentMistakes = JSON.parse(localStorage.getItem('absQuizRecentMistakes') || '[]');

    if (mode === 'unseen') {
      filtered = filtered.filter(q => {
        const key = q.related + '||' + q.q.substring(0, 60);
        return !history[key];
      });
    } else if (mode === 'bookmarked') {
      const bookmarks = JSON.parse(localStorage.getItem('absQuizBookmarks') || '[]');
      filtered = filtered.filter(q => bookmarks.includes(q.q.substring(0, 80)));
    } else if (mode === 'common-wrong') {
      filtered = filtered.filter(q => {
        const key = q.related + '||' + q.q.substring(0, 60);
        const h = history[key];
        if (!h) return false;
        return h.wrong > h.correct;
      });
    } else if (mode === 'any-mistakes') {
      filtered = filtered.filter(q => {
        const key = q.related + '||' + q.q.substring(0, 60);
        const h = history[key];
        if (!h) return false;
        return h.wrong > 0;
      });
    } else if (mode === 'recent-mistakes') {
      const recentKeys = new Set(recentMistakes.slice(-20));
      filtered = filtered.filter(q => {
        const key = q.related + '||' + q.q.substring(0, 60);
        return recentKeys.has(key);
      });
    }
  }

  if (window.CertPrepStudy) filtered = CertPrepStudy.filterUnmastered('abs', filtered);
  quizDeck = shuffle(filtered);
  qIdx = 0; correctCount = 0; answered = 0;

  if (quizDeck.length === 0) {
    document.getElementById('quizCard').style.display = 'none';
    document.getElementById('resultTitle').textContent = 'No questions match';
    document.getElementById('resultDesc').textContent = 'Adjust the filters or enable more question sources above.';
    document.getElementById('resultBar').classList.add('visible');
    return;
  }

  document.getElementById('resultBar').classList.remove('visible');
  document.getElementById('quizCard').style.display = 'block';
  updateScore();
  showQuestion();
}

function showQuestion() {
  if (qIdx >= quizDeck.length) { showResults(); return; }
  if (quizDeck.length === 0) {
    document.getElementById('qTag').textContent = '';
    document.getElementById('qText').textContent = 'No questions match your filters. Try a different mode or section.';
    document.getElementById('qOptions').innerHTML = '';
    document.getElementById('submitBtn').classList.remove('visible');
    document.getElementById('nextBtn').classList.remove('visible');
    document.getElementById('qExplanation').classList.remove('visible');
    return;
  }
  const q = quizDeck[qIdx];
  currentShuffled = shuffleOptions(q);
  const domainLabels = {d1:'D1:Fundamentals', d2:'D2:Strategy & Value', d3:'D3:Governance', d4:'D4:Transformation'};
  document.getElementById('qTag').innerHTML = (domainLabels[q.domain]||'') + ' · ' + (sectionLabels[q.section]||'') + ' — ' + q.related + '<span class="q-source ' + (q.source||'ai') + '">' + (q.source === 'aws' ? 'AWS Practice' : q.source === 'udemy' ? 'Udemy' : q.source === 'github' ? 'GitHub' : 'AI Generated') + '</span>';
  document.getElementById('qText').textContent = q.q;
  document.getElementById('qExplanation').classList.remove('visible');
  document.getElementById('nextBtn').classList.remove('visible');
  document.getElementById('submitBtn').classList.remove('visible');
  const optContainer = document.getElementById('qOptions');
  optContainer.innerHTML = '';

  const type = q.type || 'single'; // default to single

  if (type === 'multi') {
    // Multi-select: checkboxes, submit button
    currentShuffled.options.forEach((opt, i) => {
      const div = document.createElement('div');
      div.className = 'q-option';
      div.dataset.idx = i;
      div.innerHTML = '<span class="checkbox"></span><span>' + opt + '</span>';
      div.onclick = () => toggleMultiOption(div);
      optContainer.appendChild(div);
    });
    document.getElementById('submitBtn').classList.add('visible');
  } else if (type === 'order') {
    // Ordering: dropdowns — options shuffled in dropdown list
    const labels = q.orderLabels || q.correct.map((_, i) => (i+1) + '.');
    q.correct.forEach((_, i) => {
      const row = document.createElement('div');
      row.className = 'order-row';
      const label = document.createElement('span');
      label.className = 'order-label';
      label.textContent = labels[i] || (i+1) + '.';
      row.appendChild(label);
      const sel = document.createElement('select');
      sel.className = 'order-select';
      sel.dataset.pos = i;
      const placeholder = document.createElement('option');
      placeholder.value = '';
      placeholder.textContent = '— Select —';
      sel.appendChild(placeholder);
      currentShuffled.options.forEach((opt, j) => {
        const o = document.createElement('option');
        o.value = j;
        o.textContent = opt;
        sel.appendChild(o);
      });
      row.appendChild(sel);
      optContainer.appendChild(row);
    });
    document.getElementById('submitBtn').classList.add('visible');
  } else {
    // Single select: click to answer
    currentShuffled.options.forEach((opt, i) => {
      const div = document.createElement('div');
      div.className = 'q-option';
      div.textContent = opt;
      div.onclick = () => selectAnswer(i);
      optContainer.appendChild(div);
    });
  }
  updateBookmarkIcon();
}

function toggleMultiOption(div) {
  div.classList.toggle('selected');
  const cb = div.querySelector('.checkbox');
  cb.textContent = div.classList.contains('selected') ? '✓' : '';
}

function submitMulti() {
  const q = quizDeck[qIdx];
  const type = q.type || 'single';

  if (type === 'multi') {
    const options = document.querySelectorAll('.q-option');
    const selected = [...options].filter(o => o.classList.contains('selected')).map(o => parseInt(o.dataset.idx));
    const correctSet = Array.isArray(currentShuffled.correct) ? currentShuffled.correct : [currentShuffled.correct];

    options.forEach(o => {
      o.classList.add('disabled');
      const idx = parseInt(o.dataset.idx);
      if (correctSet.includes(idx)) o.classList.add('correct');
      if (selected.includes(idx) && !correctSet.includes(idx)) o.classList.add('wrong');
    });

    const isCorrect = correctSet.length === selected.length && correctSet.every(c => selected.includes(c));
    if (isCorrect) correctCount++;
    answered++;
    updateScore();
    saveAnswer(q, isCorrect);
    document.getElementById('submitBtn').classList.remove('visible');
    renderOptionExplanations(q);
    showExplanation(q);

  } else if (type === 'order') {
    const selects = document.querySelectorAll('.order-select');
    const userOrder = [...selects].map(s => parseInt(s.value));
    const correctOrder = currentShuffled.correct;

    let allCorrect = true;
    selects.forEach((sel, i) => {
      sel.disabled = true;
      if (parseInt(sel.value) === correctOrder[i]) {
        sel.classList.add('correct');
      } else {
        sel.classList.add('wrong');
        allCorrect = false;
      }
    });

    if (allCorrect) correctCount++;
    answered++;
    updateScore();
    saveAnswer(q, allCorrect);
    document.getElementById('submitBtn').classList.remove('visible');
    showExplanation(q);
  }
}

function selectAnswer(idx) {
  const q = quizDeck[qIdx];
  const options = document.querySelectorAll('.q-option');
  options.forEach(o => o.classList.add('disabled'));
  const correctIdx = Array.isArray(currentShuffled.correct) ? currentShuffled.correct[0] : currentShuffled.correct;
  options[correctIdx].classList.add('correct');
  if (idx !== correctIdx) options[idx].classList.add('wrong');
  else correctCount++;
  answered++;
  updateScore();
  saveAnswer(q, idx === correctIdx);
  renderOptionExplanations(q);
  showExplanation(q);
}

function showExplanation(q) {
  const expEl = document.getElementById('qExplanation');
  expEl.innerHTML = '<b>' + q.related + ':</b> ' + q.explanation;
  expEl.classList.add('visible');
  document.getElementById('nextBtn').classList.add('visible');
}

function updateBookmarkIcon() {
  const q = quizDeck[qIdx];
  if (!q) return;
  const bookmarks = JSON.parse(localStorage.getItem('absQuizBookmarks') || '[]');
  const qKey = q.q.substring(0, 80);
  const bmBtn = document.getElementById('bookmarkBtn');
  const isBookmarked = bookmarks.includes(qKey);
  bmBtn.classList.toggle('active', isBookmarked);
  bmBtn.innerHTML = isBookmarked ? '&#9733;' : '&#9734;';
}

function toggleBookmark() {
  const q = quizDeck[qIdx];
  const qKey = q.q.substring(0, 80);
  let bookmarks = JSON.parse(localStorage.getItem('absQuizBookmarks') || '[]');
  const idx = bookmarks.indexOf(qKey);
  if (idx > -1) bookmarks.splice(idx, 1);
  else bookmarks.push(qKey);
  localStorage.setItem('absQuizBookmarks', JSON.stringify(bookmarks));
  updateBookmarkIcon();
}

function saveAnswer(q, isCorrect) {
  const history = JSON.parse(localStorage.getItem('absQuizHistory') || '{}');
  const key = q.related + '||' + q.q.substring(0, 60);
  if (!history[key]) history[key] = {correct: 0, wrong: 0, section: q.section, related: q.related, group: q.group};
  if (isCorrect) history[key].correct++;
  else {
    history[key].wrong++;
    // Track recent mistakes
    const recent = JSON.parse(localStorage.getItem('absQuizRecentMistakes') || '[]');
    recent.push(key);
    // Keep only last 50 mistakes
    if (recent.length > 50) recent.splice(0, recent.length - 50);
    localStorage.setItem('absQuizRecentMistakes', JSON.stringify(recent));
  }
  localStorage.setItem('absQuizHistory', JSON.stringify(history));

  // Timestamped event log (powers the Progress charts in History)
  const events = JSON.parse(localStorage.getItem('absQuizEvents') || '[]');
  events.push({t: Date.now(), ok: isCorrect, section: q.section, domain: q.domain, k: key});
  localStorage.setItem('absQuizEvents', JSON.stringify(events));
  if (window.CertPrepStudy) CertPrepStudy.onAnswer(q, isCorrect);

  // Record into the active review session
  let sessions = JSON.parse(localStorage.getItem('absQuizSessions') || '[]');
  if (sessions.length === 0) {
    sessions.push({name:'Session 1', started:new Date().toISOString(), history:{}});
  }
  const sess = sessions[sessions.length - 1];
  if (!sess.history[key]) sess.history[key] = {correct:0, wrong:0, section:q.section, related:q.related, group:q.group};
  if (isCorrect) sess.history[key].correct++;
  else sess.history[key].wrong++;
  localStorage.setItem('absQuizSessions', JSON.stringify(sessions));
}

function nextQuestion() { qIdx++; showQuestion(); }

function updateScore() {
  document.getElementById('score').textContent = correctCount + '/' + answered + ' (' + quizDeck.length + ' total)';
}

function showResults() {
  document.getElementById('quizCard').style.display = 'none';
  const pct = quizDeck.length > 0 ? Math.round((correctCount/quizDeck.length)*100) : 0;
  const bar = document.getElementById('resultBar');
  bar.classList.add('visible');
  document.getElementById('resultTitle').textContent = pct + '% — ' + correctCount + '/' + quizDeck.length;
  let msg = pct >= 90 ? "Excellent! You're exam-ready." : pct >= 70 ? "Solid! Review what you missed." : pct >= 50 ? "Getting there — study the explanations." : "Keep going — try the flashcards and overview for this section.";
  document.getElementById('resultDesc').textContent = msg;
}

document.addEventListener('DOMContentLoaded', () => {
  // Only auto-start on the Quiz Me page (this file is also loaded by Mock Exam, Questions, and History)
  if (!document.getElementById('sectionFilter') || !document.getElementById('quizCard')) return;
  // Deep link support, e.g. history's bookmark link -> quiz.html?mode=bookmarked
  const deepMode = new URLSearchParams(location.search).get('mode');
  if (deepMode) {
    const modeSel = document.getElementById('modeFilter');
    if (modeSel && [...modeSel.options].some(o => o.value === deepMode)) modeSel.value = deepMode;
  }
  startQuiz();
});

// =============================================
// SOURCED PRACTICE QUESTIONS (official AWS)
// =============================================


























// ===== IMPORTED FROM AWS_Question_Bank/AIB-C01 (generated by AWS_Question_Bank/tools/import_aib.py; do not edit by hand) =====
// 3748 questions (aws 49, github 340, udemy 3359); 22 duplicates/invalid skipped. Source: AIB_Questions_Kiro.json

