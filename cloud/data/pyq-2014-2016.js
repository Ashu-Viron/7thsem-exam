/* Individual Full-Length Solved PYQs: 2016, 2015 & 2014 */
window.CC_PYQ_2014_2016 = [
  // ==================== 2016 ====================
  {
    id: '2016-A1', year: '2016', group: 'Group A', qno: 'Q1 (i–xiii)', marks: 10, unit: 'All Units', topic: 'MCQs (1 Mark Each)', type: 'MCQ', status: 'Solved',
    question: 'MCQs (2016): (i) Not a PaaS service? (ii) DCOM, RMI, CORBA are forms of? (iii) Valid dimensions of Cloud Cube? (iv) Vital technologies in cloud? (v) High-performance cluster file system? (vi) Expansion of WSDL? (vii) Not a 2nd-level storage attribute? (viii) Composability in cloud? (ix) Not a valid Google API category? (x) SOA message topologies? (xi) Provider of CaaS? (xii) Vendor without IT Mgmt SaaS? (xiii) Service model closest to traditional hosting?',
    answer: `<ol>
      <li><strong>(i) c) Salesforce</strong> (Salesforce.com is SaaS; Force.com is PaaS).</li>
      <li><strong>(ii) a) RPC</strong> (Remote Procedure Call).</li>
      <li><strong>(iii) d) Physical Location of data, Platform</strong> (Internal/External &amp; Proprietary/Open).</li>
      <li><strong>(iv) c) Web 2.0, Virtualization, Service Oriented Computing</strong> (organizer key marks (b) Utility, Grid, API).</li>
      <li><strong>(v) b) VMFS</strong> (VMware Virtual Machine File System).</li>
      <li><strong>(vi) b) Web Service Description Language.</strong></li>
      <li><strong>(vii) c) Data Access.</strong></li>
      <li><strong>(viii) c) Both Hardware and Software should be composable</strong> (organizer key marks (d)).</li>
      <li><strong>(ix) d) Geo</strong> (per Sosinsky's Google API list).</li>
      <li><strong>(x) b) Hub and Spoke</strong> (organizer printed (a) Stove and Pipe).</li>
      <li><strong>(xi) d) Google</strong> (per organizer key).</li>
      <li><strong>(xii) b) HP</strong> (per organizer key).</li>
      <li><strong>(xiii) b) PaaS</strong> (per organizer key).</li>
    </ol>`
  },
  {
    id: '2016-B2', year: '2016', group: 'Group B', qno: 'Q2', marks: 5, unit: 'Unit 1', topic: 'Cloud Definition & Service Models', type: 'Short Answer', status: 'Solved',
    question: 'Define cloud computing. Explain different service models of cloud with example. [5]',
    answer: `<p><strong>Cloud Computing:</strong> On-demand network access to a shared pool of configurable computing resources (NIST SP 800-145). <strong>Service Models:</strong> (1) <strong>IaaS</strong> — virtual compute/storage/network (Amazon EC2, S3); (2) <strong>PaaS</strong> — managed runtime &amp; dev tools (Google App Engine, Force.com); (3) <strong>SaaS</strong> — browser-based end-user apps (Gmail, Salesforce.com).</p>`
  },
  {
    id: '2016-B3', year: '2016', group: 'Group B', qno: 'Q3', marks: 5, unit: 'Unit 4', topic: 'Cloud Email vs Traditional Email for SME', type: 'Short Answer', status: 'Solved',
    question: 'A small sized enterprise is contemplating an email solution for their employees. What are the reasons you would suggest a cloud computing solution or a traditional solution? [5]',
    answer: `<p><strong>Recommendation: Cloud Email Solution (e.g., Google Workspace / Gmail or Microsoft 365).</strong></p>
    <ul>
      <li><strong>Zero Server CapEx:</strong> Avoids buying physical mail servers, UPS, and Microsoft Exchange licenses.</li>
      <li><strong>No Dedicated Mail Admin Needed:</strong> Provider handles 24/7 patching, storage backups, and uptime (99.9% SLA).</li>
      <li><strong>Enterprise-Grade Spam &amp; Malware Filtering:</strong> Built-in AI threat protection impossible for an SME to match locally.</li>
      <li><strong>Predictable Scaling &amp; Mobility:</strong> Add/remove employee mailboxes monthly with instant webmail and smartphone IMAP sync.</li>
    </ul>
    <p><em>When Traditional Might Be Chosen:</em> Only if strict defense/regulatory mandates forbid storing email outside a physically air-gapped local server.</p>`
  },
  {
    id: '2016-B4', year: '2016', group: 'Group B', qno: 'Q4', marks: 5, unit: 'Unit 2', topic: 'Hypervisor Types & IDaaS', type: 'Short Answer', status: 'Solved',
    question: 'What is a hypervisor? Explain the types of hypervisor. Explain what is meant by Identity as a service. [5]',
    answer: `<p>A <strong>Hypervisor (VMM)</strong> runs multiple isolated VMs on one host. <strong>Type 1 (Bare-Metal)</strong> installs directly on hardware (VMware ESXi, Xen, Hyper-V); <strong>Type 2 (Hosted)</strong> runs atop a Host OS (VirtualBox, VMware Workstation). <strong>IDaaS (Identity as a Service)</strong> delivers cloud-based IAM (SSO, MFA, user provisioning, directory governance) so organizations manage user authentication centrally across all SaaS/PaaS/IaaS apps.</p>`
  },
  {
    id: '2016-B5', year: '2016', group: 'Group B', qno: 'Q5', marks: 5, unit: 'Unit 2', topic: 'Google Cloud Offerings & Disintermediation', type: 'Short Answer', status: 'Solved',
    question: 'What are the two different kinds of cloud service offerings by Google? What is disintermediation? [5]',
    answer: `<p><strong>Two Kinds of Google Cloud Offerings:</strong> (1) <strong>Consumer &amp; Productivity SaaS Services</strong> — Gmail, Google Docs/Workspace, Google Search, AdWords, Analytics, Translate; (2) <strong>Developer PaaS &amp; API Platforms</strong> — Google App Engine (GAE), Google Web Toolkit (GWT), and Google REST/JS APIs (Maps, YouTube, Cloud Storage).</p>
    <p><strong>Disintermediation:</strong> Eliminating traditional intermediaries/middlemen (travel agents, physical software distributors, print directories) by connecting producers and consumers directly through automated cloud web platforms.</p>`
  },
  {
    id: '2016-B6', year: '2016', group: 'Group B', qno: 'Q6', marks: 5, unit: 'Unit 4', topic: 'ESB Features & Service Catalog Types', type: 'Short Answer', status: 'Solved',
    question: 'What are typical features of an ESB? What are the different types of catalogue services? [5]',
    answer: `<p><strong>Typical ESB Features:</strong> Message routing, protocol conversion (SOAP ↔ REST ↔ JMS), data schema transformation (XML ↔ JSON), centralized security/auth, guaranteed message queuing, and monitoring.</p>
    <p><strong>Types of Service Catalogs:</strong> (1) <strong>Business Service Catalog</strong> — customer-facing view listing business capabilities, pricing, and SLAs; (2) <strong>Technical Service Catalog</strong> — IT-facing view detailing underlying APIs, servers, databases, and service dependencies.</p>`
  },
  {
    id: '2016-B7', year: '2016', group: 'Group B', qno: 'Q7', marks: 5, unit: 'Unit 2', topic: 'Choosing a Database on AWS', type: 'Short Answer', status: 'Solved',
    question: 'What are the different factors to be considered while choosing a database for AWS? [5]',
    answer: `<ol>
      <li><strong>Data Model:</strong> Structured relational tables (Amazon RDS — MySQL/PostgreSQL/Oracle) vs. unstructured/key-value NoSQL (Amazon DynamoDB / SimpleDB).</li>
      <li><strong>Scalability &amp; Throughput:</strong> Read/write IOPS requirements and horizontal sharding needs.</li>
      <li><strong>Consistency vs. Latency:</strong> Strict ACID transactions vs. ultra-low-latency eventual consistency.</li>
      <li><strong>High Availability &amp; Durability:</strong> Multi-AZ failover, automated snapshots, and read replicas.</li>
      <li><strong>Cost &amp; Licensing:</strong> Open-source engine vs. commercial license costs and storage/request pricing.</li>
    </ol>`
  },
  {
    id: '2016-C8', year: '2016', group: 'Group C', qno: 'Q8 (a, b)', marks: 15, unit: 'Unit 1', topic: 'Cloud Ecosystem & Amazon EC2 Characteristics', type: 'Long Answer', status: 'Solved',
    question: '(a) Write a brief note on cloud ecosystem along with examples. [7] (b) Explain Amazon EC2 service characteristics. [8]',
    answer: `<p><strong>(a) Cloud Ecosystem [7]:</strong> The complete interconnected network of actors that deliver, consume, and govern cloud services: <strong>Cloud Providers</strong> (AWS, Azure, GCP), <strong>Cloud Consumers</strong> (Netflix, startups, banks), <strong>Cloud Brokers</strong> (intermediaries aggregating/optimizing multi-cloud services), <strong>Cloud Auditors</strong> (independent ISO/SOC2 security evaluators), and <strong>Cloud Carriers</strong> (ISPs/telecom networks).</p>
    <p><strong>(b) Amazon EC2 Characteristics [8]:</strong> (1) <em>Elastic Web-Scale Computing</em> (scale up/down in minutes); (2) <em>Complete Control</em> (root/admin SSH access); (3) <em>Flexible Instance Types &amp; OS</em> (Linux/Windows AMIs); (4) <em>Integrated with AWS Services</em> (S3, EBS, RDS, VPC); (5) <em>Reliable</em> (99.95% regional SLA across Availability Zones); (6) <em>Secure</em> (VPC isolation, Security Groups, IAM); (7) <em>Inexpensive</em> (On-Demand, Reserved, and Spot pay-per-use pricing).</p>`
  },
  {
    id: '2016-C9', year: '2016', group: 'Group C', qno: 'Q9 (a, b)', marks: 15, unit: 'Unit 3', topic: 'Cloud Security Architecture, Dark/Deep Web & AdWords', type: 'Long Answer', status: 'Solved',
    question: '(a) Explain cloud computing security architecture. [7] (b) What is dark web? Write down the difference between deep web and dark web. Explain the concept of Google AdWords. [8]',
    answer: `<p><strong>(a) Cloud Security Architecture [7]:</strong> Built on the <strong>CSA Reference Model</strong> (see <a href="unit-3.html#u3-security">Unit 3 Figure 3.2</a>), defining Security Boundaries across IaaS, PaaS, and SaaS, backed by four core data-protection pillars: <strong>Authentication, Authorization, Access Control, and Auditing</strong>, plus encryption at rest/in transit and Brokered Cloud Storage Access.</p>
    <p><strong>(b) Deep Web vs. Dark Web &amp; Google AdWords [8]:</strong> <em>Deep Web</em> = all unindexed private web pages (banking, email, databases — legal, ~90% of web). <em>Dark Web</em> = tiny encrypted overlay subset hosted on Tor (<code>.onion</code>) or I2P requiring special anonymizing browsers. <em>Google AdWords</em> = Google's cloud keyword-bidding ad platform using <strong>CPC (Cost-Per-Click)</strong> billing so advertisers pay only when users click their targeted search ads.</p>`
  },
  {
    id: '2016-C10', year: '2016', group: 'Group C', qno: 'Q10 (a, b)', marks: 15, unit: 'Unit 4', topic: 'Launching EC2 Instance & SOA Protocol Stack', type: 'Long Answer', status: 'Solved',
    question: '(a) What is an Amazon EC2 instance? Explain the process of launching an Amazon EC2 instance. [7] (b) Explain the protocol stack for Service Oriented Architecture (SOA) with a neat diagram. [8]',
    answer: `<p><strong>(a) Launching an Amazon EC2 Instance [7]:</strong> An EC2 instance is a virtual server running on AWS. Launch steps: (1) Open AWS EC2 Console → (2) Select an <strong>AMI</strong> (OS image) → (3) Choose <strong>Instance Type</strong> (CPU/RAM) → (4) Configure VPC/subnet &amp; attach <strong>EBS storage</strong> → (5) Configure <strong>Security Group</strong> firewall ports (SSH/HTTP) → (6) Create/select <strong>SSH Key Pair</strong> (<code>.pem</code>) → (7) Launch &amp; connect via SSH/RDP.</p>
    <p><strong>(b) SOA Protocol Stack [8]:</strong> 5-layer stack (see <a href="unit-4.html#u4-soa">Unit 4 Figure 4.1</a>): (1) <em>Transport</em> (HTTP/HTTPS/TCP), (2) <em>XML Messaging</em> (SOAP/REST), (3) <em>Service Description</em> (WSDL), (4) <em>Discovery &amp; QoS</em> (UDDI, WS-Security, WS-Policy), (5) <em>Orchestration</em> (WS-BPEL).</p>`
  },
  {
    id: '2016-C11', year: '2016', group: 'Group C', qno: 'Q11', marks: 15, unit: 'Unit 2', topic: 'Components of Amazon AWS', type: 'Long Answer', status: 'Solved',
    question: 'What are the different components used in Amazon AWS? [15]',
    answer: `<p>Major components of the AWS cloud ecosystem:</p>
    <ul>
      <li><strong>Compute:</strong> Amazon EC2 (virtual servers), Auto Scaling, Elastic Load Balancing (ELB), AWS Elastic Beanstalk (PaaS).</li>
      <li><strong>Storage:</strong> Amazon S3 (Object Storage), Amazon EBS (Block Storage for EC2), Amazon Glacier (archival).</li>
      <li><strong>Database:</strong> Amazon RDS (Managed SQL), Amazon DynamoDB / SimpleDB (NoSQL).</li>
      <li><strong>Networking &amp; CDN:</strong> Amazon VPC (Virtual Private Cloud), Route 53 (DNS), Amazon CloudFront (CDN).</li>
      <li><strong>Messaging, Security &amp; Monitoring:</strong> Amazon SQS (Queues), SNS (Notifications), AWS IAM (Identity/RBAC), and Amazon CloudWatch (telemetry/alerts).</li>
    </ul>`
  },
  {
    id: '2016-C12', year: '2016', group: 'Group C', qno: 'Q12', marks: 15, unit: 'Unit 1', topic: 'Traditional Data Centres vs Cloud Computing', type: 'Comparison', status: 'Solved',
    question: 'What is the difference between traditional data centres and cloud? [15]',
    answer: `<table><thead><tr><th>Dimension</th><th>Traditional On-Premises Data Centre</th><th>Cloud Computing</th></tr></thead><tbody>
      <tr><td><strong>Cost Model</strong></td><td>Heavy upfront CapEx (servers, cooling, real estate).</td><td>Pay-as-you-go OpEx (zero upfront hardware).</td></tr>
      <tr><td><strong>Provisioning Time</strong></td><td>Weeks to months (procurement, racking, wiring).</td><td>Seconds to minutes (on-demand self-service).</td></tr>
      <tr><td><strong>Scalability</strong></td><td>Fixed peak capacity; idle hardware wasted off-peak.</td><td>Rapid automatic horizontal &amp; vertical elasticity.</td></tr>
      <tr><td><strong>Hardware Utilization</strong></td><td>Typically low (~10–20%).</td><td>High (~70–85%) via virtualization &amp; multi-tenancy.</td></tr>
      <tr><td><strong>Maintenance &amp; DR</strong></td><td>Managed entirely by in-house IT staff; costly DR site.</td><td>Automated patching &amp; multi-region DR by CSP.</td></tr>
      <tr><td><strong>Control</strong></td><td>Full physical control over hardware and location.</td><td>Shared responsibility; abstracted physical hardware.</td></tr>
    </tbody></table>`
  },

  // ==================== 2015 ====================
  {
    id: '2015-A1', year: '2015', group: 'Group A', qno: 'Q1 (i–x)', marks: 10, unit: 'All Units', topic: 'MCQs (1 Mark Each)', type: 'MCQ', status: 'Solved',
    question: 'MCQs (2015): (i) Factors before implementing cloud? (ii) Number one concern about cloud? (iii) Vital technique for cloud environments? (iv) Not a cloud solution? (v) Correct combination of CSP and service? (vi) Geographic distribution of data is a major issue because? (vii) What can cloud replace? (viii) Amazon EC2 is which model? (ix) Widely used cloud services? (x) Programming language Google included for App Engine?',
    answer: `<ol>
      <li><strong>(i) d) All of these</strong> (user satisfaction, cost reduction, info sensitivity).</li>
      <li><strong>(ii) d) Information security.</strong></li>
      <li><strong>(iii) a) Virtualization.</strong></li>
      <li><strong>(iv) c) IBM Deep Blue.</strong></li>
      <li><strong>(v) b) Intuit and QuickBooks Online.</strong> <em>(Organizer Misprint Alert: Organizer ticked (a) Google and AWS, which is wrong — AWS is Amazon!)</em></li>
      <li><strong>(vi) c) Complicates regulatory compliance</strong> (and (d) raises security concerns).</li>
      <li><strong>(vii) d) All of these.</strong></li>
      <li><strong>(viii) b) Infrastructure as a Service.</strong></li>
      <li><strong>(ix) d) All of these</strong> (Gmail, Twitter, YouTube).</li>
      <li><strong>(x) b) Java.</strong> <em>(Organizer Misprint Alert: Organizer ticked (c) SQL — GAE originally supported Python and Java!)</em></li>
    </ol>`
  },
  {
    id: '2015-B2', year: '2015', group: 'Group B', qno: 'Q2', marks: 5, unit: 'Unit 1', topic: 'Case Study: Clean-and-Green Energy Cloud Deployment', type: 'Short Answer', status: 'Solved',
    question: 'Clean-and-Green Energy, a power generation and distribution company, has decided to deploy cloud-based solutions for (i) Real-time Load Management and (ii) Online Consumer Billing. Discuss advantages/disadvantages of both systems in cloud. [5]',
    answer: `<p><strong>(i) Real-Time Load Management:</strong></p>
    <ul>
      <li><em>Advantages:</em> Massive elastic compute for ingesting millions of smart-meter readings and running predictive demand analytics across regions.</li>
      <li><em>Disadvantages:</em> Mission-critical grid control cannot tolerate Internet outages, network latency, or cyber-attack disruption; requires hybrid/edge failover.</li>
    </ul>
    <p><strong>(ii) Online Consumer Billing:</strong></p>
    <ul>
      <li><em>Advantages:</em> Ideal for cloud — absorbs huge monthly bill-due-date traffic spikes via rapid elasticity, cuts server CapEx, and offers 24/7 global web/mobile self-service.</li>
      <li><em>Disadvantages:</em> Consumer financial/PCI-DSS data privacy, multi-tenant breach risk, and regulatory data-residency requirements.</li>
    </ul>`
  },
  {
    id: '2015-B3', year: '2015', group: 'Group B', qno: 'Q3', marks: 5, unit: 'Unit 1', topic: 'Multi-Tenancy in SaaS', type: 'Short Answer', status: 'Solved',
    question: 'Explain, in brief, what "multi-tenancy" is in the context of SaaS. Mention three significant characteristics of a typical SaaS solution. [5]',
    answer: `<p><strong>Multi-Tenancy in SaaS:</strong> A single shared software instance and database architecture serves multiple customer organizations ("tenants") concurrently while logically isolating each tenant's data and UI configurations—maximizing provider efficiency and lowering subscription cost.</p>
    <p><strong>Three SaaS Characteristics:</strong> (1) Browser-based ubiquitous access; (2) Centralized automatic upgrades with zero client maintenance; (3) Subscription/pay-per-use utility pricing (plus API mashup extensibility).</p>`
  },
  {
    id: '2015-B4', year: '2015', group: 'Group B', qno: 'Q4 (a, b)', marks: 5, unit: 'Unit 2', topic: 'Process-Level vs System-Level Virtualization', type: 'Comparison', status: 'Solved',
    question: '(a) What is virtualization? (b) Compare Process-level and System-level virtualization with respect to technique and virtualization model. [5]',
    answer: `<p><strong>(a) Virtualization:</strong> Creating virtualized software versions of physical hardware, OS, storage, or application runtimes.</p>
    <p><strong>(b) Comparison:</strong></p>
    <table><thead><tr><th>Aspect</th><th>Process-Level Virtualization</th><th>System-Level Virtualization</th></tr></thead><tbody>
      <tr><td><strong>Technique</strong></td><td>Runtime interpreter / ABI translation atop Host OS.</td><td>Hypervisor (VMM) partitioning physical hardware.</td></tr>
      <tr><td><strong>Virtualization Model</strong></td><td>Virtualizes a single process/application environment.</td><td>Virtualizes a complete hardware machine running full Guest OSes.</td></tr>
      <tr><td><strong>Examples</strong></td><td>Java Virtual Machine (JVM), .NET CLR, Wine.</td><td>VMware ESXi, Xen, KVM, VirtualBox.</td></tr>
    </tbody></table>`
  },
  {
    id: '2015-B5', year: '2015', group: 'Group B', qno: 'Q5', marks: 5, unit: 'Unit 3', topic: 'CSA Cloud Security Model', type: 'Short Answer', status: 'Solved',
    question: 'Describe Cloud Security Model as defined by Cloud Security Alliance (CSA). [5]',
    answer: `<p>The <strong>CSA Cloud Reference Model</strong> maps security responsibilities across the SPI stack (IaaS → PaaS → SaaS) using explicit <strong>Security Boundaries</strong>. Each upper layer inherits capabilities and security risks from layers beneath it. Below the boundary, the CSP builds and enforces controls; above it, the customer must enforce OS, app, IAM, and data controls—verified via <strong>Security Mapping</strong> against compliance standards (ISO 27001, PCI-DSS).</p>`
  },
  {
    id: '2015-B6', year: '2015', group: 'Group B', qno: 'Q6 (a, b)', marks: 5, unit: 'Unit 2', topic: 'Google AdWords (CPC) & Google Analytics', type: 'Short Answer', status: 'Solved',
    question: '(a) Benefits of Google AdWords & what is CPC? (b) Functions of Google Analytics & how does it work? [5]',
    answer: `<p><strong>(a) Google AdWords &amp; CPC:</strong> Displays targeted keyword ads next to Google Search results. <em>Benefits:</em> Instant global reach, precise geographic/keyword targeting, flexible budgets, and measurable ROI. <strong>CPC (Cost-Per-Click)</strong> means advertisers pay only when a user actually clicks their ad.</p>
    <p><strong>(b) Google Analytics:</strong> Free cloud web-analytics SaaS. <em>How it works:</em> Website owners embed a small JavaScript tracking snippet into pages; visitor browsers send session events to Google's cloud. <em>Functions:</em> Tracks visitor counts, bounce rate, referral sources, geographic demographics, and e-commerce conversion funnels.</p>`
  },
  {
    id: '2015-C7', year: '2015', group: 'Group C', qno: 'Q7', marks: 15, unit: 'Unit 1', topic: 'NIST Reference Model (5-3-4)', type: 'Long Answer', status: 'Solved',
    question: 'With respect to the NIST Reference Model of Cloud Computing, explain with suitable schematic and examples: (i) Essential Characteristics (ii) Service Models (iii) Deployment Models. [15]',
    answer: `<p>Present the complete <strong>NIST SP 800-145</strong> framework with schematic (<a href="unit-1.html#u1-nist">Unit 1 Figure 1.1</a>): (i) All 5 Essential Characteristics, (ii) IaaS/PaaS/SaaS with examples, and (iii) Public/Private/Community/Hybrid deployment models with examples.</p>`
  },
  {
    id: '2015-C8', year: '2015', group: 'Group C', qno: 'Q8 (a, b)', marks: 15, unit: 'Unit 1', topic: 'Cloud Advantages/Disadvantages & SLA Parameters', type: 'Long Answer', status: 'Solved',
    question: '(a) Discuss three main advantages and two major disadvantages of cloud computing with suitable examples. (b) Describe key parameters used in a typical Cloud Service Level Agreement (SLA). [15]',
    answer: `<p><strong>(a) Advantages &amp; Disadvantages:</strong> <em>3 Advantages:</em> OpEx cost savings (startup hosting on AWS), rapid elasticity (e-commerce festive scaling), global collaboration (Google Docs). <em>2 Disadvantages:</em> Security/multi-tenancy breach risk, vendor lock-in &amp; Internet outage dependency.</p>
    <p><strong>(b) Key Cloud SLA Parameters:</strong> (1) Availability/Uptime % (e.g., 99.9% = max 8.76 hrs/yr downtime); (2) Latency &amp; throughput guarantees; (3) Support response &amp; MTTR; (4) Data privacy, encryption &amp; geographic residency; (5) Backup &amp; Disaster Recovery (RPO/RTO); (6) Service Credit financial penalties; (7) Termination &amp; data portability terms.</p>`
  },
  {
    id: '2015-C9', year: '2015', group: 'Group C', qno: 'Q9', marks: 15, unit: 'Unit 1', topic: 'IaaS and SaaS Concepts with Diagrams', type: 'Long Answer', status: 'Solved',
    question: 'Explain the concept of IaaS and SaaS. Use suitable examples and/or appropriate schematic diagrams to help establish your understanding. [15]',
    answer: `<p>Detail <strong>IaaS</strong> (virtualized compute/storage/network, workloads, VPS partitioning, pods/aggregations/silos; examples: AWS EC2/S3, Rackspace) and <strong>SaaS</strong> (multi-tenant browser-delivered apps, automatic upgrades, mashups, Open SaaS/SOA; examples: Gmail, Salesforce.com, Office 365) with <a href="unit-1.html#u1-service-models">Figure 1.3</a> and <a href="unit-1.html#u1-iaas">Figure 1.4</a>.</p>`
  },
  {
    id: '2015-C10', year: '2015', group: 'Group C', qno: 'Q10 (a–d)', marks: 15, unit: 'Unit 2', topic: 'Virtualization in IaaS, Full vs Para-Virtualization, AWS AMI HVM vs PV', type: 'Long Answer', status: 'Solved',
    question: '(a) Virtualization in the context of IaaS. (b) Benefits of Virtualization. (c) Differences between Full Virtualization and Para-Virtualization. (d) AWS AMIs use HVM and PV — mention respective situations where AMIs use PV or HVM. [15]',
    answer: `<p><strong>(a–b) Virtualization in IaaS &amp; Benefits:</strong> Enables hardware partitioning into VPS instances, multi-tenant pooling, elastic scaling, server consolidation, and live migration.</p>
    <p><strong>(c) Full Virtualization (HVM) vs. Para-Virtualization (PV):</strong> <em>Full (HVM)</em> runs unmodified guest OS using hardware CPU extensions (Intel VT-x / AMD-V), supporting Windows &amp; Linux. <em>PV</em> requires a modified guest OS kernel issuing direct <em>hypercalls</em> to the hypervisor.</p>
    <p><strong>(d) AWS AMI Situations:</strong> Use <strong>HVM</strong> for Windows instances, modern Linux kernels, GPU/enhanced-networking workloads, and best overall performance (current AWS default). Use <strong>PV</strong> only for legacy older-generation AWS instances lacking hardware virtualization extensions.</p>`
  },
  {
    id: '2015-C11', year: '2015', group: 'Group C', qno: 'Q11 (a–d)', marks: 15, unit: 'Unit 2', topic: 'EC2, S3 vs EBS, Google APIs & Google App Engine', type: 'Long Answer', status: 'Solved',
    question: '(a) Key features of Amazon EC2. (b) Differences between Amazon S3 and EBS. (c) What are Google APIs, broad categories & 2 compatible languages? (d) What does Google App Engine do & 2 services provided by it? [15]',
    answer: `<p><strong>(a) Amazon EC2:</strong> Elastic virtual servers from AMIs, root control, auto-scaling, VPC security, pay-per-use.</p>
    <p><strong>(b) S3 vs. EBS:</strong> <em>S3</em> = Object storage (flat buckets, REST API, independent of EC2, static assets/backups). <em>EBS</em> = Block storage (raw virtual drive attached to one EC2 instance, OS boot volumes &amp; databases).</p>
    <p><strong>(c) Google APIs:</strong> REST/JS interfaces for embedding Google services. Broad categories: Ads/AdSense, AJAX/Search, Maps/Geo, Social/YouTube, Cloud/Productivity. Compatible languages: <strong>Java, Python</strong> (also PHP, JavaScript, Go).</p>
    <p><strong>(d) Google App Engine (GAE):</strong> PaaS platform that hosts and auto-scales web applications on Google's infrastructure. Two services: <strong>Cloud Datastore (NoSQL)</strong> and <strong>Memcache / Task Queues</strong>.</p>`
  },
  {
    id: '2015-C12', year: '2015', group: 'Group C', qno: 'Q12 (a–e)', marks: 15, unit: 'Unit 2', topic: 'Short Notes: AWS, Cloud Cube, GWT, SQL Azure, VMM', type: 'Short Notes', status: 'Solved',
    question: 'Write short notes on any three: (a) Amazon AWS (b) Cloud Cube Model (c) Google GWT (d) Microsoft SQL Azure (e) Virtual Machine Monitor (VMM). [5×3=15]',
    answer: `<ul>
      <li><strong>(a) Amazon AWS:</strong> Public cloud ecosystem (EC2, S3, EBS, RDS, VPC, CloudWatch).</li>
      <li><strong>(b) Cloud Cube Model:</strong> Jericho Forum 4-dimensional security classification (I/E, P/O, Per/D-p, Insourced/Outsourced).</li>
      <li><strong>(c) Google GWT (Google Web Toolkit):</strong> Open-source toolkit allowing developers to write AJAX front-ends in <strong>Java</strong>, compiled into optimized cross-browser JavaScript.</li>
      <li><strong>(d) Microsoft SQL Azure:</strong> Cloud relational DB service built on SQL Server, accessed over TCP/IP via the <strong>TDS</strong> protocol.</li>
      <li><strong>(e) Virtual Machine Monitor (VMM):</strong> Another name for a <strong>Hypervisor</strong> (Type 1 Bare-Metal / Type 2 Hosted) managing VM isolation and hardware scheduling.</li>
    </ul>`
  },

  // ==================== 2014 ====================
  {
    id: '2014-A1', year: '2014', group: 'Group A', qno: 'Q1 (i–xii)', marks: 10, unit: 'All Units', topic: 'MCQs (1 Mark Each)', type: 'MCQ', status: 'Solved',
    question: 'MCQs (2014): (i) AWS distribution model? (ii) Name of Rackspace cloud service? (iii) Organization fostering cloud security standards? (iv) What is Cloud Foundry? (v) Not an advantage of cloud? (vi) Company that shut down its storage service? (vii) Not a PaaS service? (viii) Feature not belonging in private cloud? (ix) What is private cloud? (x) Amazon product with massive outage? (xi) Number one concern about cloud? (xii) Not a major cloud platform?',
    answer: `<ol>
      <li><strong>(i) b) Infrastructure as a Service.</strong></li>
      <li><strong>(ii) b) Cloud Servers.</strong></li>
      <li><strong>(iii) b) Cloud Security Alliance (CSA).</strong> <em>(Organizer Misprint Alert: Organizer ticked (c) cloud security watchdog!)</em></li>
      <li><strong>(iv) b) VMware-led open source PaaS.</strong></li>
      <li><strong>(v) b) Easier to maintain a cloud network.</strong></li>
      <li><strong>(vi) c) Iron Mountain.</strong></li>
      <li><strong>(vii) c) Amazon EC2.</strong></li>
      <li><strong>(viii) c) Dial-home support</strong> (organizer printed ✓ on (b)).</li>
      <li><strong>(ix) b) A cloud architecture maintained within an enterprise data center.</strong> <em>(Organizer Misprint Alert: Organizer wrongly ticked (c)!)</em></li>
      <li><strong>(x) b) EBS</strong> (2011 AWS outage).</li>
      <li><strong>(xi) b) Security concerns.</strong></li>
      <li><strong>(xii) b) IBM Deep Blue.</strong></li>
    </ol>`
  },
  {
    id: '2014-B2-6', year: '2014', group: 'Group B', qno: 'Q2–Q6', marks: 15, unit: 'Unit 1', topic: 'Cloud vs Grid/Pervasive, Scalability vs Elasticity, NIST, Behavioral Factors', type: 'Short Answer', status: 'Solved',
    question: 'Q2: Advantages & disadvantages of cloud computing. Q3: How does cloud computing differ from grid computation and pervasive computation? Q4: Difference between scalability and elasticity? Q5: Explain NIST model with diagram. Q6: What are the behavioral factors relating to cloud adoption?',
    answer: `<p><strong>Q2 (Advantages/Disadvantages):</strong> OpEx savings, elasticity, global access, DR vs. security/privacy, Internet dependency, vendor lock-in.</p>
    <p><strong>Q3 (Cloud vs. Grid vs. Pervasive):</strong> <em>Grid Computing</em> federates distributed heterogeneous computers to solve one massive scientific batch job; <em>Pervasive Computing</em> embeds invisible sensors/processors into everyday physical environments (IoT); <em>Cloud Computing</em> pools virtualized datacenter resources as elastic commercial utility services.</p>
    <p><strong>Q4 (Scalability vs. Elasticity):</strong> <em>Scalability</em> = planned long-term capacity growth; <em>Elasticity</em> = automatic, real-time expansion <em>and contraction</em> matching sudden demand spikes.</p>
    <p><strong>Q5 (NIST Model):</strong> 5 Essential Characteristics + 3 Service Models + 4 Deployment Models (<a href="unit-1.html#u1-nist">Unit 1 Figure 1.1</a>).</p>
    <p><strong>Q6 (Behavioral Factors in Cloud Adoption):</strong> Per Sosinsky — fear of change, status-quo bias, endowment effect (valuing owned hardware more than rented), fear of losing local control/anonymity, and IT staff job-security anxiety.</p>`
  },
  {
    id: '2014-C7-11', year: '2014', group: 'Group C', qno: 'Q7–Q11', marks: 45, unit: 'All Units', topic: 'Amazon Cloud, Hypervisors, vMotion/DRS/DVS, Cloud Cube, Open SaaS/SOA, Lifecycle, CSA Boundaries, Short Notes', type: 'Long Answer', status: 'Solved',
    question: 'Q7: (a) Amazon Cloud characteristics (b) Type I vs Type II Hypervisor (c) vMotion, DRS, DVS. Q8: (a) Jericho Forum Cloud Cube (b) Deployment models. Q9: IaaS, Open SaaS using SOA & SOA protocol stack. Q10: (a) 6-stage Cloud Service Lifecycle (b) CSA reference model with security boundaries. Q11: Short notes (Google Cloud, Chromium OS, IDaaS, Windows Azure, Hybrid Cloud).',
    answer: `<p><strong>Q7:</strong> (a) AWS EC2/S3 elasticity, reliability, security, pay-per-use; (b) Type 1 Bare-Metal vs Type 2 Hosted (<a href="unit-2.html#u2-hypervisors">Unit 2 Fig. 2.2</a>); (c) <strong>vMotion</strong> = zero-downtime live VM migration, <strong>DRS</strong> = automated cluster CPU/RAM load balancing via vMotion, <strong>DVS</strong> = centralized virtual switch spanning multiple ESXi hosts.</p>
    <p><strong>Q8:</strong> (a) Cloud Cube 4 dimensions (<a href="unit-1.html#u1-nist">Unit 1 Fig. 1.2</a>); (b) Public, Private, Community, Hybrid clouds.</p>
    <p><strong>Q9:</strong> IaaS (virtualized compute/storage/network) + Open SaaS built on modular SOA exchanging XML/SOAP/REST + 5-layer SOA Protocol Stack (<a href="unit-4.html#u4-soa">Unit 4 Fig. 4.1</a>).</p>
    <p><strong>Q10:</strong> (a) 6 Stages of Cloud Service Lifecycle (<a href="unit-3.html#u3-lifecycle">Unit 3 Fig. 3.1</a>); (b) CSA Security Boundaries stepped model (<a href="unit-3.html#u3-security">Unit 3 Fig. 3.2</a>).</p>
    <p><strong>Q11 Short Notes:</strong> <em>Google Cloud</em> (GAE, Docs, Search, APIs); <em>Chromium OS</em> (Google's open-source lightweight Linux thin-client OS running browser-based cloud apps); <em>IDaaS</em> (cloud IAM/SSO/MFA); <em>Windows Azure</em> (Compute, Storage, Fabric Controller, SQL Azure, AppFabric); <em>Hybrid Cloud</em> (Private + Public with cloud bursting).</p>`
  }
];
