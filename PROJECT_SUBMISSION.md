# 🐾 PetPal - Your AI Pet Care Assistant

## 🚀 **Project Submission for JS AI Build-a-thon**

### 🎯 **The Problem I'm Solving**

Pet ownership can be overwhelming, especially for first-time pet parents. Pet owners often struggle with:

- **Health concerns**: "Is this behavior normal?" "Should I be worried about this symptom?"
- **Care guidance**: "What should I feed my pet?" "How often should I groom them?"
- **Emergency situations**: "My pet ate something they shouldn't have - what do I do?"
- **Behavioral issues**: "Why is my pet acting this way?" "How do I train them?"

**PetPal** provides instant, reliable AI-powered assistance for pet care questions, combining professional veterinary knowledge with practical pet care guidance.

---

### 🏗️ **Why I Chose This Template**

I selected the **[Serverless GenAI assistant with LangChain](https://azure.github.io/ai-app-templates/repo/azure-samples/serverless-chat-langchainjs/)** template because:

- **RAG (Retrieval-Augmented Generation)**: Perfect for providing accurate, document-based pet care advice
- **Serverless Architecture**: Cost-effective and scalable for a pet care service
- **LangChain.js**: Excellent for building conversational AI with context awareness
- **Azure Integration**: Production-ready cloud infrastructure
- **TypeScript**: Type safety for reliable pet health information

---

### 🎨 **Key Customizations Made**

#### 🎨 **Visual & Branding**

- **Pet-themed design**: Warm brown/sandy color palette (`#8B5A3C`, `#F4A460`, `#FFF8DC`)
- **Custom favicon**: Pet paw print logo
- **Branding**: "🐾 PetPal" with paw emoji throughout the interface
- **Pet-friendly UI**: Rounded corners (`--azc-border-radius: 20px`) for a softer, friendlier look

#### 🔧 **Functional Enhancements**

- **Pet Profile System**: Custom `pet-care-tools` component for managing pet information
- **Quick Action Tools**: Pre-built prompts for common pet care scenarios
- **Session Management**: User-specific chat history for personalized pet care tracking
- **Automated Interactions**: Tools automatically trigger chat conversations

#### 📚 **Content Specialization**

- **Pet Care Knowledge Base**: Replaced generic business documents with pet care resources
- **Veterinary Guidance**: Focus on health, nutrition, behavior, and emergency care
- **Species-Specific Advice**: Tailored responses for different types of pets

#### 🏗️ **Architecture Improvements**

- **Component Integration**: Connected pet tools with chat interface
- **Event-Driven Design**: Custom events for tool selection and profile updates
- **Local Storage**: Persistent user and pet profile data
- **Modular Structure**: Separated pet care tools from main chat component

---

### 🛠️ **Technical Stack**

| Component | Technology | Purpose |
|-----------|------------|---------|
| **Frontend** | Lit Web Components + TypeScript | Interactive pet care interface |
| **Backend** | Azure Functions + LangChain.js | AI-powered pet advice processing |
| **Database** | Azure Cosmos DB | Pet profiles & chat history |
| **Hosting** | Azure Static Web Apps | Serverless web hosting |
| **AI/ML** | Azure OpenAI + RAG | Intelligent pet care responses |
| **Infrastructure** | Bicep (IaC) | Automated Azure deployment |

---

### 🚀 **Live Demo & Deployment**

```bash
# Quick start with Azure Developer CLI
azd auth login
azd up
```

**Features Include:**

- 💬 **Conversational AI** for pet care questions
- 📋 **Pet Profile Management** for personalized advice
- 🏥 **Health Monitoring** with symptom tracking
- 🍽️ **Nutrition Guidance** for different pet types
- 🎾 **Behavioral Support** for training and socialization
- 🚨 **Emergency Assistance** for urgent situations

---

### 🎯 **Impact & Vision**

**PetPal** aims to:

- **Reduce pet owner anxiety** through instant, reliable guidance
- **Improve pet health outcomes** with early intervention advice
- **Support responsible pet ownership** with educational resources
- **Bridge the gap** between pet owners and professional veterinary care

---

### 🤝 **Why Vote for PetPal?**

- ✅ **Solves a Real Problem**: Every pet owner has questions and concerns
- ✅ **Production Ready**: Built on enterprise-grade Azure infrastructure
- ✅ **Highly Customized**: Significant transformation from base template
- ✅ **Scalable Solution**: Can serve thousands of pet owners simultaneously
- ✅ **Community Impact**: Promotes better pet care and responsible ownership

---

### 📦 **Getting Started**

1. **Clone the repository**
2. **Install dependencies**: `npm install`
3. **Configure Azure**: Set up your Azure OpenAI and Cosmos DB
4. **Deploy**: `azd up`
5. **Start helping pets**: Ask PetPal anything about pet care!

---

## 🐾 Made with ❤️ for pets and their humans

*Template: [Azure Samples - Serverless Chat LangChain.js](https://github.com/Azure-Samples/serverless-chat-langchainjs)*
