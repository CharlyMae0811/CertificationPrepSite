const quizQuestions = [
  // DEMO: AI-generated practice questions written for this demo (source "ai", example true).
  // No real exam, course or practice-test questions are included.
  {"q": "A company has thousands of past support emails that are already labeled 'spam' or 'not spam'. It wants a model that labels new emails the same way. Which type of machine learning is this?", "options": ["Unsupervised learning", "Reinforcement learning", "Supervised learning", "Dimensionality reduction"], "correct": 2, "section": "b", "group": "concepts", "related": "Supervised", "domain": "d1", "explanation": "Supervised learning trains on examples that already carry the correct label. Unsupervised learning works on data without labels.", "source": "ai", "example": true},
  {"q": "A retailer wants to group its customers into segments based on purchase behavior. There are no predefined segment labels. Which approach fits?", "options": ["Clustering, an unsupervised technique", "Binary classification", "Linear regression", "Reinforcement learning"], "correct": 0, "section": "b", "group": "concepts", "related": "Unsupervised", "domain": "d1", "explanation": "Clustering finds groups in unlabeled data. Classification and regression both need labeled examples.", "source": "ai", "example": true},
  {"q": "A warehouse robot learns the fastest route by trial and error. It earns points for quick deliveries and loses points for collisions. Which type of learning is this?", "options": ["Supervised learning", "Unsupervised learning", "Transfer learning", "Reinforcement learning"], "correct": 3, "section": "b", "group": "concepts", "related": "Reinforcement Learning", "domain": "d1", "explanation": "Reinforcement learning has an agent act in an environment and learn from rewards and penalties.", "source": "ai", "example": true},
  {"q": "A streaming service wants to predict whether each subscriber will cancel next month: yes or no. Which ML task is this?", "options": ["Regression", "Binary classification", "Clustering", "Anomaly detection"], "correct": 1, "section": "b", "group": "concepts", "related": "Binary Classification", "domain": "d1", "explanation": "Two possible outcomes make this binary classification. Regression would predict a number, such as months until cancellation.", "source": "ai", "example": true},
  {"q": "Only 1% of a bank's transactions are fraudulent. A model that always predicts 'not fraud' reaches 99% accuracy. Which metric shows how many fraud cases the model actually catches?", "options": ["Accuracy", "Recall", "Mean squared error", "BLEU score"], "correct": 1, "section": "c", "group": "concepts", "related": "Accuracy", "domain": "d1", "explanation": "Recall is the share of real positives the model finds. Accuracy is misleading on heavily imbalanced data.", "source": "ai", "example": true},
  {"q": "A logistics company trains a model that predicts delivery time in minutes. Which metric is suited to evaluate it?", "options": ["F1 score", "Area under the ROC curve", "Root mean squared error (RMSE)", "Confusion matrix"], "correct": 2, "section": "c", "group": "concepts", "related": "Accuracy", "domain": "d1", "explanation": "RMSE measures how far numeric predictions are from the true values. F1, AUC and the confusion matrix are classification tools.", "source": "ai", "example": true},
  {"q": "A model scores 99% on its training data but only 71% on new data. Which TWO actions help? (Select TWO.)", "options": ["Add more varied training data", "Train for many more epochs on the same data", "Apply regularization or early stopping", "Add more layers to the model", "Remove the validation set"], "correct": [0, 2], "section": "d", "group": "concepts", "related": "Overfitting", "domain": "d1", "explanation": "The model is overfitting. More varied data and regularization or early stopping help it generalize. More epochs or more layers make it worse.", "source": "ai", "example": true, "type": "multi"},
  {"q": "A dataset has a 'payment_method' column with the text values card, cash and voucher. The algorithm only accepts numbers. Which technique prepares this column?", "options": ["One-hot encoding", "Increasing the learning rate", "Flipping and cropping images", "Top-p sampling"], "correct": 0, "section": "d", "group": "concepts", "related": "Feature Engineering", "domain": "d1", "explanation": "One-hot encoding turns each category into its own 0/1 column. It is a standard feature engineering step for categorical data.", "source": "ai", "example": true},
  {"q": "A team wants to find the best learning rate and tree depth for a model without running dozens of training jobs by hand. What should it use?", "options": ["SageMaker Ground Truth", "SageMaker Model Cards", "Amazon Comprehend", "SageMaker automatic model tuning"], "correct": 3, "section": "d", "group": "concepts", "related": "Hyperparameter Tuning", "domain": "d1", "explanation": "Automatic model tuning runs many training jobs with different hyperparameter values and keeps the best one.", "source": "ai", "example": true},
  {"q": "A data science team wants one managed service to build, train and deploy its own custom ML models. Which service should it use?", "options": ["Amazon Rekognition", "Amazon SageMaker", "Amazon Q Business", "Amazon Textract"], "correct": 1, "section": "s2", "group": "services", "related": "SageMaker", "domain": "d1", "explanation": "SageMaker covers the whole lifecycle for custom models. Rekognition and Textract are pre-built AI services for specific tasks.", "source": "ai", "example": true},
  {"q": "An analyst needs to import CSV files from Amazon S3, fix missing values and create new columns through a visual interface with very little code. Which SageMaker capability fits?", "options": ["SageMaker Model Monitor", "SageMaker Clarify", "SageMaker Data Wrangler", "SageMaker Model Cards"], "correct": 2, "section": "s2", "group": "services", "related": "Data Wrangler", "domain": "d1", "explanation": "Data Wrangler is the visual data preparation tool in SageMaker. Model Monitor and Clarify work on models, not on raw data preparation.", "source": "ai", "example": true},
  {"q": "A company has 50,000 unlabeled product photos and needs people to label them before training an image classifier. Which service manages the labeling work?", "options": ["SageMaker Ground Truth", "SageMaker Feature Store", "Amazon Rekognition", "Amazon Personalize"], "correct": 0, "section": "s2", "group": "services", "related": "Ground Truth", "domain": "d1", "explanation": "Ground Truth manages human labeling workflows and workforces. Feature Store keeps features, it does not create labels.", "source": "ai", "example": true},
  {"q": "A deployed model slowly gets worse because customer behavior has changed since training. Which SageMaker capability detects this automatically?", "options": ["SageMaker JumpStart", "SageMaker Canvas", "SageMaker Data Wrangler", "SageMaker Model Monitor"], "correct": 3, "section": "s2", "group": "services", "related": "Model Monitor", "domain": "d1", "explanation": "Model Monitor compares live data and predictions against a baseline and alerts on drift.", "source": "ai", "example": true},
  {"q": "Two teams calculate 'average basket value' differently, once for training and once for real-time predictions. They want one shared, consistent definition. Which SageMaker capability helps?", "options": ["SageMaker Clarify", "SageMaker Feature Store", "SageMaker Ground Truth", "SageMaker Model Cards"], "correct": 1, "section": "s2", "group": "services", "related": "Feature Store", "domain": "d1", "explanation": "Feature Store is a central repository that serves the same features for training (offline) and inference (online).", "source": "ai", "example": true},
  {"q": "A marketing analyst with no coding skills wants to build a sales forecast by pointing and clicking. Which service fits?", "options": ["Amazon SageMaker Studio notebooks", "Amazon Comprehend", "Amazon SageMaker Canvas", "AWS Glue"], "correct": 2, "section": "s2", "group": "services", "related": "Canvas", "domain": "d1", "explanation": "SageMaker Canvas is the no-code interface for business users. Studio notebooks require writing code.", "source": "ai", "example": true},
  {"q": "Which statement best describes a foundation model?", "options": ["A large model pretrained on broad data that can be adapted to many tasks", "A small model trained for exactly one task", "A database that stores vectors", "A rule-based system written by experts"], "correct": 0, "section": "a", "group": "concepts", "related": "Foundation Model (FM)", "domain": "d2", "explanation": "Foundation models are pretrained on very large, broad datasets and can then be adapted to many downstream tasks.", "source": "ai", "example": true},
  {"q": "How does a large language model produce text?", "options": ["It looks up complete answers in a database", "It predicts the next token based on probabilities, one token at a time", "It runs a fixed set of if-then rules", "It copies the most similar training document"], "correct": 1, "section": "a", "group": "concepts", "related": "Foundation Model (FM)", "domain": "d2", "explanation": "LLMs generate text token by token, each time choosing from a probability distribution over possible next tokens.", "source": "ai", "example": true},
  {"q": "A policy chatbot must give consistent, repeatable answers to the same question. Which inference parameter change helps?", "options": ["Raise the temperature", "Raise top-p to 1.0", "Lower the temperature", "Increase the maximum output length"], "correct": 2, "section": "a", "group": "concepts", "related": "Temperature", "domain": "d2", "explanation": "A low temperature makes the model pick the most likely tokens, so answers are more deterministic.", "source": "ai", "example": true},
  {"q": "A marketing team finds the slogans a model writes too predictable and wants more variety. What should it try?", "options": ["Raise the temperature", "Lower the temperature to 0", "Reduce the context window", "Add a stop sequence"], "correct": 0, "section": "a", "group": "concepts", "related": "Temperature", "domain": "d2", "explanation": "A higher temperature flattens the probability distribution, so less likely tokens are chosen more often and the output is more varied.", "source": "ai", "example": true},
  {"q": "A developer adds three example reviews with their sentiment labels to the prompt before the review that should be classified. What is this technique called?", "options": ["Zero-shot prompting", "Few-shot prompting", "Fine-tuning", "Retrieval Augmented Generation"], "correct": 1, "section": "a", "group": "concepts", "related": "Few-shot", "domain": "d2", "explanation": "Few-shot prompting shows the model a handful of examples inside the prompt. No model weights change.", "source": "ai", "example": true},
  {"q": "A prompt asks a model to classify a support ticket as 'billing' or 'technical' and gives no examples. What is this technique called?", "options": ["Few-shot prompting", "Chain-of-thought prompting", "Fine-tuning", "Zero-shot prompting"], "correct": 3, "section": "a", "group": "concepts", "related": "Few-shot", "domain": "d2", "explanation": "Zero-shot means the model gets only the instruction and relies on what it learned in pretraining.", "source": "ai", "example": true},
  {"q": "What are embeddings?", "options": ["Compressed copies of the training data", "Rules that block harmful prompts", "Numerical vectors that capture the meaning of text or other content", "The random seed of a model"], "correct": 2, "section": "a", "group": "concepts", "related": "Embeddings", "domain": "d2", "explanation": "Embeddings map content to vectors so that items with similar meaning end up close together.", "source": "ai", "example": true},
  {"q": "A search feature should find documents with a similar meaning even when they use different words than the query. What makes this possible?", "options": ["Comparing the embeddings of the query and the documents", "Raising the temperature", "Keyword matching with exact strings", "A larger maximum output length"], "correct": 0, "section": "a", "group": "concepts", "related": "Embeddings", "domain": "d2", "explanation": "Semantic search compares embedding vectors, usually in a vector store, instead of matching exact keywords.", "source": "ai", "example": true},
  {"q": "A user pastes a 400-page contract into a chat assistant and gets an error that the input is too long. Which limit was hit?", "options": ["The temperature range", "The context window", "The provisioned throughput", "The embedding dimension"], "correct": 1, "section": "a", "group": "concepts", "related": "Context Window", "domain": "d2", "explanation": "The context window is the maximum number of tokens a model can take in and produce in one request.", "source": "ai", "example": true},
  {"q": "Which TWO statements about tokens are true? (Select TWO.)", "options": ["Tokens are the pieces of text a model reads and writes", "A token is always exactly one word", "Input and output tokens count toward the context window and toward on-demand cost", "Tokens are only used during training", "More tokens always mean better answers"], "correct": [0, 2], "section": "a", "group": "concepts", "related": "Context Window", "domain": "d2", "explanation": "Tokens are word pieces. Both the context window limit and on-demand pricing are counted in tokens.", "source": "ai", "example": true, "type": "multi"},
  {"q": "A model confidently cites a scientific study that does not exist. What is this behavior called?", "options": ["Overfitting", "Data drift", "Prompt injection", "Hallucination"], "correct": 3, "section": "a", "group": "concepts", "related": "Hallucinations", "domain": "d2", "explanation": "A hallucination is output that sounds plausible but is factually wrong or made up.", "source": "ai", "example": true},
  {"q": "A company wants its assistant to stop inventing product details. Which approach reduces this most directly?", "options": ["Raise the temperature", "Use a model with fewer parameters", "Ground the answers in the company's own documents with RAG", "Remove the system prompt"], "correct": 2, "section": "a", "group": "concepts", "related": "Hallucinations", "domain": "d2", "explanation": "Giving the model retrieved source text to answer from reduces hallucinations. A higher temperature makes them more likely.", "source": "ai", "example": true},
  {"q": "A team keeps one standard prompt with placeholders for product name and target audience and fills them in for every request. What is this called?", "options": ["An embedding", "A prompt template", "A guardrail", "A model card"], "correct": 1, "section": "a", "group": "concepts", "related": "Prompt Templates", "domain": "d2", "explanation": "A prompt template is a reusable prompt with variables. It keeps prompts consistent across users and requests.", "source": "ai", "example": true},
  {"q": "What does fine-tuning a foundation model do?", "options": ["It trains the pretrained model further on a smaller, task-specific dataset and changes its weights", "It adds documents to the prompt at request time", "It lowers the temperature permanently", "It converts the model into a rule-based system"], "correct": 0, "section": "a", "group": "concepts", "related": "Fine-tuning", "domain": "d2", "explanation": "Fine-tuning updates model weights with labeled examples from your domain. Adding documents at request time is RAG.", "source": "ai", "example": true},
  {"q": "What happens at request time in Retrieval Augmented Generation (RAG)?", "options": ["The model is retrained on new documents", "The model's weights are frozen and compressed", "The temperature is set to zero", "Relevant documents are retrieved and added to the prompt before the model answers"], "correct": 3, "section": "a", "group": "concepts", "related": "RAG", "domain": "d2", "explanation": "RAG retrieves matching content from a knowledge source and passes it to the model as context. The model itself is not retrained.", "source": "ai", "example": true},
  {"q": "A company wants to use Amazon's own family of foundation models in Amazon Bedrock for text, image and video understanding. Which family is that?", "options": ["Amazon Lex", "Amazon Polly", "Amazon Nova", "Amazon Kendra"], "correct": 2, "section": "s1", "group": "services", "related": "Amazon Nova", "domain": "d2", "explanation": "Amazon Nova is Amazon's foundation model family in Bedrock. Lex, Polly and Kendra are separate AI services.", "source": "ai", "example": true},
  {"q": "Which statement describes Amazon Bedrock?", "options": ["A labeling service for training data", "A fully managed service that offers foundation models from several providers through an API", "A no-code tool for tabular predictions", "A service that extracts text from scanned documents"], "correct": 1, "section": "s1", "group": "services", "related": "Bedrock", "domain": "d2", "explanation": "Bedrock gives serverless API access to foundation models from Amazon and other providers.", "source": "ai", "example": true},
  {"q": "A startup wants to try foundation models from different providers through one API before choosing one. It does not want to manage any infrastructure. Which service fits?", "options": ["Amazon Bedrock", "Amazon SageMaker Ground Truth", "Amazon Rekognition", "AWS Glue"], "correct": 0, "section": "s1", "group": "services", "related": "Bedrock", "domain": "d3", "explanation": "Bedrock exposes many foundation models behind one serverless API, so models can be compared without setting up infrastructure.", "source": "ai", "example": true},
  {"q": "A production application sends a steady, high volume of requests to a model in Amazon Bedrock and needs guaranteed capacity. Which option fits?", "options": ["On-demand inference", "Batch inference", "A larger context window", "Provisioned Throughput"], "correct": 3, "section": "s1", "group": "services", "related": "Bedrock", "domain": "d3", "explanation": "Provisioned Throughput reserves model capacity for predictable, high-volume workloads. On-demand is pay per token without a capacity guarantee.", "source": "ai", "example": true},
  {"q": "An assistant must look up an order, check the refund policy and then call the refund API, all within one conversation. Which Amazon Bedrock capability orchestrates these steps?", "options": ["Bedrock Guardrails", "Bedrock model evaluation", "Bedrock Agents", "Provisioned Throughput"], "correct": 2, "section": "s1", "group": "services", "related": "Bedrock", "domain": "d3", "explanation": "Agents break a request into steps and call APIs and knowledge bases to complete it.", "source": "ai", "example": true},
  {"q": "A company must summarize one million documents overnight. Nobody waits for the results in real time. Which Amazon Bedrock option is the most cost-effective?", "options": ["Provisioned Throughput for one year", "On-demand calls from a single thread", "Batch inference", "A custom fine-tuned model"], "correct": 2, "section": "s1", "group": "services", "related": "Bedrock", "domain": "d3", "explanation": "Batch inference processes large sets of prompts asynchronously at a lower price than real-time on-demand calls.", "source": "ai", "example": true},
  {"q": "A health insurer's chatbot must refuse to give medical advice and must mask personal data in its answers. Which feature implements this?", "options": ["A lower temperature", "Bedrock Guardrails", "SageMaker Model Monitor", "A longer system prompt only"], "correct": 1, "section": "s1", "group": "services", "related": "Bedrock Guardrails", "domain": "d3", "explanation": "Guardrails enforce denied topics and sensitive information filters independently of the model's own behavior.", "source": "ai", "example": true},
  {"q": "Which TWO things can Amazon Bedrock Guardrails do? (Select TWO.)", "options": ["Filter harmful content categories", "Increase a model's context window", "Block topics that you define as denied", "Reduce the price per token", "Retrain the model every night"], "correct": [0, 2], "section": "s1", "group": "services", "related": "Bedrock Guardrails", "domain": "d3", "explanation": "Guardrails provide content filters, denied topics, word filters and sensitive information filters. They do not change model size or price.", "source": "ai", "example": true, "type": "multi"},
  {"q": "Employees want to ask questions across SharePoint, Confluence and Amazon S3 documents. The company wants a ready-made assistant and no development work. Which service fits?", "options": ["Amazon Q Business", "Amazon SageMaker JumpStart", "Amazon Comprehend", "Amazon Lex"], "correct": 0, "section": "s1", "group": "services", "related": "Q Business", "domain": "d3", "explanation": "Q Business is a managed generative AI assistant that connects to enterprise data sources through built-in connectors.", "source": "ai", "example": true},
  {"q": "A company worries that its internal assistant could show salary documents to employees who must not see them. How does Amazon Q Business handle this?", "options": ["It hides all documents that contain numbers", "It only answers questions from administrators", "It respects the existing access permissions of each user for the connected data sources", "It asks every user for a password per document"], "correct": 2, "section": "s1", "group": "services", "related": "Q Business", "domain": "d3", "explanation": "Q Business answers only from content the signed-in user is already allowed to access.", "source": "ai", "example": true},
  {"q": "A chatbot must answer from product manuals that change every week. The company does not want to retrain a model. Which Amazon Bedrock feature fits?", "options": ["Model distillation", "Continued pre-training", "Provisioned Throughput", "Knowledge Bases"], "correct": 3, "section": "s1", "group": "services", "related": "RAG", "domain": "d3", "explanation": "Knowledge Bases implement RAG: documents are indexed and the relevant passages are retrieved at request time, so updates need no retraining.", "source": "ai", "example": true},
  {"q": "A team sets up a knowledge base for Retrieval Augmented Generation. Which TWO components does it need? (Select TWO.)", "options": ["An embeddings model", "A vector store", "A labeled training dataset", "A GPU training cluster", "A hyperparameter tuning job"], "correct": [0, 1], "section": "s1", "group": "services", "related": "RAG", "domain": "d3", "explanation": "Documents are converted to embeddings and stored in a vector store for similarity search. RAG needs no training job.", "source": "ai", "example": true, "type": "multi"},
  {"q": "A team wants to deploy a pretrained open-source model into its own SageMaker account with a few clicks and then customize it. What should it use?", "options": ["SageMaker Clarify", "SageMaker JumpStart", "Amazon Q Business", "SageMaker Ground Truth"], "correct": 1, "section": "s2", "group": "services", "related": "SM JumpStart", "domain": "d3", "explanation": "JumpStart is the SageMaker hub of pretrained models and solution templates that can be deployed and fine-tuned.", "source": "ai", "example": true},
  {"q": "A social platform wants to detect unsafe content in images that users upload, without training a model. Which service fits?", "options": ["Amazon Textract", "Amazon Comprehend", "Amazon Rekognition", "Amazon Polly"], "correct": 2, "section": "s3", "group": "services", "related": "Rekognition", "domain": "d3", "explanation": "Rekognition offers content moderation for images and videos out of the box.", "source": "ai", "example": true},
  {"q": "A retailer wants to detect and count people in video from its store cameras without building a model. Which service fits?", "options": ["Amazon Rekognition", "Amazon Transcribe", "Amazon Personalize", "Amazon Kendra"], "correct": 0, "section": "s3", "group": "services", "related": "Rekognition", "domain": "d3", "explanation": "Rekognition detects objects, people and activities in images and video.", "source": "ai", "example": true},
  {"q": "A company wants to find the sentiment and the key phrases in 100,000 product reviews. Which service fits?", "options": ["Amazon Rekognition", "Amazon Textract", "Amazon Translate", "Amazon Comprehend"], "correct": 3, "section": "s3", "group": "services", "related": "Comprehend", "domain": "d3", "explanation": "Comprehend is the natural language processing service for sentiment, entities and key phrases.", "source": "ai", "example": true},
  {"q": "A support team needs to find and redact personal data such as names and phone numbers in text tickets. Which service fits?", "options": ["Amazon Polly", "Amazon Comprehend", "Amazon Rekognition", "Amazon Forecast"], "correct": 1, "section": "s3", "group": "services", "related": "Comprehend", "domain": "d3", "explanation": "Comprehend can detect and redact personally identifiable information in text.", "source": "ai", "example": true},
  {"q": "An accounting team wants to pull totals, dates and line-item tables out of scanned invoices. Which service fits?", "options": ["Amazon Textract", "Amazon Comprehend", "Amazon Transcribe", "Amazon Lex"], "correct": 0, "section": "s3", "group": "services", "related": "Textract", "domain": "d3", "explanation": "Textract extracts text, form fields and tables from scanned documents. Comprehend analyzes text that is already digital.", "source": "ai", "example": true},
  {"q": "A pipeline receives scanned customer letters. It must first read the text and then determine the sentiment. Which TWO services does it combine? (Select TWO.)", "options": ["Amazon Textract", "Amazon Polly", "Amazon Comprehend", "Amazon Personalize", "Amazon Lex"], "correct": [0, 2], "section": "s3", "group": "services", "related": "Textract", "domain": "d3", "explanation": "Textract reads the text from the scans, Comprehend analyzes the sentiment of that text.", "source": "ai", "example": true, "type": "multi"},
  {"q": "An online shop wants product recommendations based on each visitor's browsing history, without building its own models. Which service fits?", "options": ["Amazon Comprehend", "Amazon Kendra", "Amazon Personalize", "Amazon Textract"], "correct": 2, "section": "s3", "group": "services", "related": "Personalize", "domain": "d3", "explanation": "Personalize is the managed recommendation service.", "source": "ai", "example": true},
  {"q": "A support chatbot must always answer in the company's specific tone and terminology. Prompt engineering was not enough, and the company has 5,000 labeled prompt and response pairs. What should it do next?", "options": ["Raise the temperature", "Add a vector store", "Switch to zero-shot prompts", "Fine-tune the model with the labeled pairs"], "correct": 3, "section": "a", "group": "concepts", "related": "Fine-tuning", "domain": "d3", "explanation": "Fine-tuning with labeled examples teaches the model a consistent style and vocabulary.", "source": "ai", "example": true},
  {"q": "An assistant must answer from price lists that change every day and must cite its sources. Which approach fits better than fine-tuning?", "options": ["Continued pre-training", "Retrieval Augmented Generation", "A higher temperature", "A smaller context window"], "correct": 1, "section": "a", "group": "concepts", "related": "RAG", "domain": "d3", "explanation": "RAG reads current documents at request time and can return the sources. A fine-tuned model would be outdated the next day.", "source": "ai", "example": true},
  {"q": "A hiring model was trained mostly on resumes from one demographic group and now rates other groups lower. What is the cause?", "options": ["Bias from unrepresentative training data", "A context window that is too small", "A temperature that is too low", "Too much regularization"], "correct": 0, "section": "d", "group": "concepts", "related": "Bias", "domain": "d4", "explanation": "A model learns the patterns in its data. If groups are missing or underrepresented, its predictions for them are worse.", "source": "ai", "example": true},
  {"q": "A team finds that its training data underrepresents rural customers. What is the best first step?", "options": ["Raise the temperature", "Remove the validation set", "Collect more balanced, representative data", "Deploy and wait for complaints"], "correct": 2, "section": "d", "group": "concepts", "related": "Bias", "domain": "d4", "explanation": "Fixing the data is the most direct way to reduce bias. The other options do not address the cause.", "source": "ai", "example": true},
  {"q": "A loan model performs well overall but much worse for applicants over 60. Which responsible AI dimension is affected?", "options": ["Robustness", "Privacy", "Fairness", "Sustainability"], "correct": 2, "section": "d", "group": "concepts", "related": "Bias", "domain": "d4", "explanation": "Fairness means the system works comparably well for different groups of people.", "source": "ai", "example": true},
  {"q": "A bank must tell applicants which factors led to a declined loan. Which model property does it need?", "options": ["Low latency", "Explainability", "A large context window", "High throughput"], "correct": 1, "section": "d", "group": "concepts", "related": "Explainability", "domain": "d4", "explanation": "Explainability means people can understand why a model produced a certain output.", "source": "ai", "example": true},
  {"q": "A regulator requires that every prediction can be traced to clear decision rules. Which model type is the easiest to explain?", "options": ["A deep neural network with 200 layers", "A large language model", "An ensemble of 500 models", "A small decision tree"], "correct": 3, "section": "d", "group": "concepts", "related": "Explainability", "domain": "d4", "explanation": "Simple models such as small decision trees are transparent. Deep networks are more accurate on complex tasks but hard to interpret.", "source": "ai", "example": true},
  {"q": "A team wants to measure bias in its dataset before training and to see which features drive the model's predictions. Which SageMaker capability fits?", "options": ["SageMaker Feature Store", "SageMaker Canvas", "SageMaker Clarify", "SageMaker JumpStart"], "correct": 2, "section": "s2", "group": "services", "related": "Clarify", "domain": "d4", "explanation": "Clarify computes bias metrics for data and models and produces feature attribution reports.", "source": "ai", "example": true},
  {"q": "Which TWO things does Amazon SageMaker Clarify provide? (Select TWO.)", "options": ["Bias metrics for datasets and models", "A human labeling workforce", "Explanations of which features influenced a prediction", "Automatic code generation", "Vector storage"], "correct": [0, 2], "section": "s2", "group": "services", "related": "Clarify", "domain": "d4", "explanation": "Clarify covers bias detection and explainability. Labeling is Ground Truth.", "source": "ai", "example": true, "type": "multi"},
  {"q": "Auditors want one document per model that states its intended use, risk rating, training details and evaluation results. Which SageMaker capability fits?", "options": ["SageMaker Model Cards", "SageMaker Data Wrangler", "SageMaker Model Monitor", "SageMaker Ground Truth"], "correct": 0, "section": "s2", "group": "services", "related": "Model Cards", "domain": "d4", "explanation": "Model Cards record the key facts about a model in one place for governance and audits.", "source": "ai", "example": true},
  {"q": "A public chatbot must not return hate speech or insults, whether they appear in the user's prompt or in the model's answer. Which feature fits?", "options": ["A higher temperature", "Content filters in Bedrock Guardrails", "SageMaker Feature Store", "Provisioned Throughput"], "correct": 1, "section": "s1", "group": "services", "related": "Bedrock Guardrails", "domain": "d4", "explanation": "Guardrails content filters screen both prompts and responses for categories such as hate, insults and violence.", "source": "ai", "example": true},
  {"q": "An AWS Lambda function needs to call a model in Amazon Bedrock. What is the most secure way to give it access?", "options": ["Store an administrator's access key in the function code", "Attach an IAM role with a least-privilege policy to the function", "Make the model public", "Use the root user credentials"], "correct": 1, "section": "s6", "group": "services", "related": "AWS IAM", "domain": "d5", "explanation": "An IAM role provides temporary credentials with only the permissions the function needs.", "source": "ai", "example": true},
  {"q": "Only the data science team may invoke one specific model in Amazon Bedrock. How is this enforced?", "options": ["With a longer system prompt", "With a lower temperature", "With SageMaker Model Cards", "With an IAM policy that allows the invoke action only on that model for that team"], "correct": 3, "section": "s6", "group": "services", "related": "AWS IAM", "domain": "d5", "explanation": "IAM policies control who can call which Bedrock actions on which model resources.", "source": "ai", "example": true},
  {"q": "Which TWO are IAM best practices for an ML team? (Select TWO.)", "options": ["Grant least privilege", "Share one administrator access key in the team", "Use IAM roles for applications instead of long-term access keys", "Put access keys into notebook code", "Turn off MFA to save time"], "correct": [0, 2], "section": "s6", "group": "services", "related": "AWS IAM", "domain": "d5", "explanation": "Least privilege and roles with temporary credentials reduce the damage a leaked credential can do.", "source": "ai", "example": true, "type": "multi"},
  {"q": "An auditor asks who deleted a SageMaker endpoint last Tuesday. Which service has the answer?", "options": ["AWS CloudTrail", "Amazon CloudWatch metrics", "AWS Artifact", "Amazon Inspector"], "correct": 0, "section": "s6", "group": "services", "related": "AWS CloudTrail", "domain": "d5", "explanation": "CloudTrail records API calls with the caller, time and parameters. CloudWatch metrics show performance, not who did what.", "source": "ai", "example": true},
  {"q": "A governance team needs a history of the API activity in its AI accounts, such as who changed a guardrail or created a model customization job. Which service provides it?", "options": ["AWS Trusted Advisor", "Amazon Macie", "AWS CloudTrail", "AWS Artifact"], "correct": 2, "section": "s6", "group": "services", "related": "AWS CloudTrail", "domain": "d5", "explanation": "CloudTrail is the audit log of account activity.", "source": "ai", "example": true},
  {"q": "A company needs AWS's SOC 2 report and ISO certificates for its own audit. Where does it get them?", "options": ["AWS CloudTrail", "AWS Config", "Amazon Inspector", "AWS Artifact"], "correct": 3, "section": "s6", "group": "concepts", "related": "AWS Artifact", "domain": "d5", "explanation": "AWS Artifact is the self-service portal for AWS compliance reports and agreements.", "source": "ai", "example": true},
  {"q": "Which statement describes AWS Artifact?", "options": ["It scans code for vulnerabilities", "It gives on-demand access to AWS compliance reports and agreements", "It stores model artifacts after training", "It records API calls"], "correct": 1, "section": "s6", "group": "concepts", "related": "AWS Artifact", "domain": "d5", "explanation": "Despite the name, AWS Artifact has nothing to do with model artifacts. It provides compliance documents.", "source": "ai", "example": true},
  {"q": "A customer worries that its prompts to Amazon Bedrock will be used to train the base models. What is correct?", "options": ["Prompts and outputs are not used to train the base models and are not shared with model providers", "All prompts are used for training unless you opt out", "Prompts are public after 30 days", "Only prompts longer than 1,000 tokens are used for training"], "correct": 0, "section": "s1", "group": "services", "related": "Bedrock", "domain": "d5", "explanation": "Bedrock does not use customer inputs or outputs to train base models and does not share them with model providers.", "source": "ai", "example": true},
  {"q": "A company's training data must never travel over the public internet between its VPC and Amazon SageMaker. What should it use?", "options": ["A public endpoint with a strong password", "An internet gateway with a security group", "VPC interface endpoints (AWS PrivateLink)", "A larger instance type"], "correct": 2, "section": "s2", "group": "services", "related": "SageMaker", "domain": "d5", "explanation": "Interface endpoints keep traffic to the service on the AWS network instead of the public internet.", "source": "ai", "example": true},
  {"q": "Order the stages of a machine learning project from FIRST to LAST.", "options": ["Collect and prepare the data", "Train the model", "Evaluate the model", "Deploy and monitor the model"], "correct": [0, 1, 2, 3], "type": "order", "orderLabels": ["1. First", "2. Second", "3. Third", "4. Last"], "section": "d", "group": "concepts", "related": "Feature Engineering", "domain": "d1", "explanation": "Data comes first, then training, then evaluation on data the model has not seen, and only then deployment with monitoring.", "source": "ai", "example": true},
  {"q": "Order these ways to adapt a foundation model from LOWEST to HIGHEST cost and effort.", "options": ["Prompt engineering", "Retrieval Augmented Generation (RAG)", "Fine-tuning"], "correct": [0, 1, 2], "type": "order", "orderLabels": ["1. Lowest", "2. Middle", "3. Highest"], "section": "a", "group": "concepts", "related": "Fine-tuning", "domain": "d3", "explanation": "Prompt engineering changes only the prompt. RAG adds a retrieval system. Fine-tuning needs labeled data and a training job.", "source": "ai", "example": true}
];

// =============================================
// SECTION 2: SageMaker Platform
// =============================================

// --- SageMaker (Core) ---


// =============================================
// SECTION 3: Pre-Built AI Services
// =============================================


// =============================================
// SECTION 4: Data, Storage & Analytics
// =============================================


// =============================================
// SECTION 5: Compute & Architecture
// =============================================


// =============================================
// SECTION 6: Security, Governance & Compliance
// =============================================


// =============================================
// SECTION A: GenAI Prompting & Runtime Controls
// =============================================


// =============================================
// SECTION B: ML Task Types
// =============================================


// =============================================
// SECTION C: Evaluation Metrics
// =============================================


// =============================================
// SECTION D: Training & Model Behaviour
// =============================================


// =============================================
// QUIZ ENGINE
// =============================================
const sectionLabels = {
  s1:"1. Foundation Models", s2:"2. SageMaker", s3:"3. Pre-Built AI",
  s4:"4. Data & Storage", s5:"5. Compute", s6:"6. Security",
  a:"A. Prompting", b:"B. ML Tasks", c:"C. Metrics", d:"D. Training"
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
  return { options: newOptions, correct: newCorrect };
}

// Question source toggles (AWS Practice / AI Generated / Dojo), shared by Quiz Me and Mock Exam.
// Questions without an explicit source flag are treated as AI generated.
const SRC_KEY = 'quizSourceToggles';
function getSrcToggles() {
  return Object.assign({aws:true, ai:true, dojo:true, udemy:true, ccp:true, oep:true, devto:true}, JSON.parse(localStorage.getItem(SRC_KEY) || '{}'));
}
function sourceAllowed(q) {
  if (window.CertPrepStudy && !CertPrepStudy.allowedByRepetition(q)) return false;
  return getSrcToggles()[q.source || 'ai'] !== false;
}
function renderSrcChips() {
  const t = getSrcToggles();
  ['aws','ai','dojo','udemy','ccp','oep','devto'].forEach(s => {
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
  // the question bank re-filters its list
  if (document.getElementById('filterSection') && typeof renderQuestions === 'function') renderQuestions();
}
document.addEventListener('DOMContentLoaded', renderSrcChips);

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
    const history = JSON.parse(localStorage.getItem('quizHistory') || '{}');
    const recentMistakes = JSON.parse(localStorage.getItem('quizRecentMistakes') || '[]');

    if (mode === 'unseen') {
      filtered = filtered.filter(q => {
        const key = q.related + '||' + q.q.substring(0, 60);
        return !history[key];
      });
    } else if (mode === 'bookmarked') {
      const bookmarks = JSON.parse(localStorage.getItem('quizBookmarks') || '[]');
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

  if (window.CertPrepStudy) filtered = CertPrepStudy.filterUnmastered('aip', filtered);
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
  const domainLabels = {d1:'D1:AI/ML', d2:'D2:GenAI', d3:'D3:FM Apps', d4:'D4:Responsible AI', d5:'D5:Security'};
  document.getElementById('qTag').innerHTML = (domainLabels[q.domain]||'') + ' · ' + (sectionLabels[q.section]||'') + ' — ' + q.related + '<span class="q-source ' + (q.source||'ai') + '">' + (q.source === 'aws' ? 'AWS Practice' : q.source === 'dojo' ? 'Udemy (curated)' : q.source === 'udemy' ? 'Udemy (full)' : q.source === 'ccp' ? 'CloudCertPrep' : q.source === 'oep' ? 'Open Exam Prep' : q.source === 'devto' ? 'Dev.to' : 'AI Generated') + '</span>';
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
  const bookmarks = JSON.parse(localStorage.getItem('quizBookmarks') || '[]');
  const qKey = q.q.substring(0, 80);
  const bmBtn = document.getElementById('bookmarkBtn');
  const isBookmarked = bookmarks.includes(qKey);
  bmBtn.classList.toggle('active', isBookmarked);
  bmBtn.innerHTML = isBookmarked ? '&#9733;' : '&#9734;';
}

function toggleBookmark() {
  const q = quizDeck[qIdx];
  const qKey = q.q.substring(0, 80);
  let bookmarks = JSON.parse(localStorage.getItem('quizBookmarks') || '[]');
  const idx = bookmarks.indexOf(qKey);
  if (idx > -1) bookmarks.splice(idx, 1);
  else bookmarks.push(qKey);
  localStorage.setItem('quizBookmarks', JSON.stringify(bookmarks));
  updateBookmarkIcon();
}

function saveAnswer(q, isCorrect) {
  const history = JSON.parse(localStorage.getItem('quizHistory') || '{}');
  const key = q.related + '||' + q.q.substring(0, 60);
  if (!history[key]) history[key] = {correct: 0, wrong: 0, section: q.section, related: q.related, group: q.group};
  if (isCorrect) history[key].correct++;
  else {
    history[key].wrong++;
    // Track recent mistakes
    const recent = JSON.parse(localStorage.getItem('quizRecentMistakes') || '[]');
    recent.push(key);
    // Keep only last 50 mistakes
    if (recent.length > 50) recent.splice(0, recent.length - 50);
    localStorage.setItem('quizRecentMistakes', JSON.stringify(recent));
  }
  localStorage.setItem('quizHistory', JSON.stringify(history));

  // Timestamped event log (powers the Progress charts in History)
  const events = JSON.parse(localStorage.getItem('quizEvents') || '[]');
  events.push({t: Date.now(), ok: isCorrect, section: q.section, domain: q.domain, k: key});
  localStorage.setItem('quizEvents', JSON.stringify(events));
  if (window.CertPrepStudy) CertPrepStudy.onAnswer(q, isCorrect);

  // Record into the active review session
  let sessions = JSON.parse(localStorage.getItem('quizSessions') || '[]');
  if (sessions.length === 0) {
    sessions.push({name:'Session 1', started:new Date().toISOString(), history:{}});
  }
  const sess = sessions[sessions.length - 1];
  if (!sess.history[key]) sess.history[key] = {correct:0, wrong:0, section:q.section, related:q.related, group:q.group};
  if (isCorrect) sess.history[key].correct++;
  else sess.history[key].wrong++;
  localStorage.setItem('quizSessions', JSON.stringify(sessions));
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
// SOURCED PRACTICE QUESTIONS (exam-style)
// =============================================


// Multi-select uses type:"multi" with correct as array
// Ordering uses type:"order" with correct as array of option indices in correct order

// =============================================
// SOURCED PRACTICE QUESTIONS — BATCH 2
// =============================================






// =============================================
// GAP-FILLING QUESTIONS (concepts in overview without dedicated quiz coverage)
// =============================================


// =============================================
// DATA SERVICES — gap fill (Neptune, ElastiCache, S3 Glacier)
// =============================================


// =============================================
// METRICS — one scenario, three questions (precision / recall / accuracy)
// =============================================


// =============================================
// ML PIPELINE STAGES — exam-guide vocabulary (Task 1.3)
// =============================================


// =============================================
// DOMAIN 1 COURSE GAPS — logistic regression, determinism, pipeline flashcards, AUC, RMSE
// =============================================


// =============================================
// DOMAIN 2 COURSE GAPS — transformer, FM lifecycle, diffusion, in-context learning, pricing, business metrics
// =============================================


// =============================================
// DOMAIN 3 COURSE GAPS — catastrophic forgetting, PEFT, benchmarks, agents, jailbreaking
// =============================================


// =============================================
// DOMAIN 4 COURSE GAPS — class imbalance, Clarify metrics, denied topics, transparency tradeoffs, RLHF, PDP
// =============================================


// =============================================
// DOMAIN 5 COURSE GAPS — IAM roles, deny wins, adversarial inputs, EU AI Act, data roles, lifecycle, scope
// =============================================


// =============================================
// UDEMY PRACTICE EXAM (Tutorials Dojo style) — batch 1, 20 questions
// =============================================


// =============================================
// UDEMY PRACTICE EXAM (Tutorials Dojo style) — batch 2
// (Q7 shared-responsibility, Q13 creative-scripts, Q21 RAG, Q29 global-infra are already in batch 1)
// =============================================


// =============================================
// UDEMY PRACTICE EXAM (Tutorials Dojo style) — batch 3
// (Q53 Amazon Q Business techniques duplicates batch-1 Q5; skipped)
// =============================================


// =============================================
// UDEMY PRACTICE EXAMS (datacumulus) — full set, source tag 'udemy', 265 questions, 4 tests
// Auto-extracted from AIF_All_Practice_Questions.md. Replaces the earlier hand-transcribed dojo batches.
// =============================================


// =============================================
// COVERAGE GAP FILL — AUC/ROC (metrics) and bias types (responsible AI)
// =============================================


// =============================================
// AIF_Questions_Kiro.json — CloudCertPrep (ccp), Open Exam Prep (oep), Udemy, Dev.to (devto)
// Auto-ingested; duplicates of questions already in the bank were skipped. srcId = id in the JSON.
// =============================================

