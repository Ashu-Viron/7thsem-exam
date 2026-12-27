/* Complete Solved PYQs: 2025-26, 2024-25, 2023-24 (100% Extracted from Official MAKAUT Papers) */
window.CC_PYQ_RECENT = [
  // ==================== 2025-2026 (PEC-CS701B / PEC-IT701C) ====================
  {
    id: '2026-A1', year: '2025-26', group: 'Group A', qno: 'Q1 (I–XII)', marks: 10, unit: 'All Units', topic: 'Very Short Answers (1 Mark Each)', type: 'Short / 1-Mark', status: 'Solved',
    question: 'Answer any ten of the following (1×10=10): (I) What does IaaS stand for? (II) Give an example of Hybrid Cloud. (III) Give one example of SaaS. (IV) What is PaaS? (V) Mention one Cloud Client. (VI) What is SLA in cloud computing? (VII) Name four deployment models of cloud. (VIII) Differentiate SaaS and PaaS in one line. (IX) What is CDN? (X) What is Google Translate in terms of cloud service? (XI) State the key difference between IaaS and PaaS. (XII) Give an example of a Cloud Communication Protocol.',
    answer: `<ol>
      <li><strong>IaaS:</strong> Infrastructure as a Service — delivers virtualized compute, storage, and networking on demand (e.g., Amazon EC2).</li>
      <li><strong>Hybrid Cloud Example:</strong> AWS Outposts + AWS Public Cloud, or an enterprise running a private VMware vSphere datacenter bursting into Microsoft Azure.</li>
      <li><strong>SaaS Example:</strong> Google Gmail, Salesforce.com, or Microsoft Office 365.</li>
      <li><strong>PaaS:</strong> Platform as a Service — provides a managed runtime, OS, middleware, and development tools so developers only build and deploy application code (e.g., Google App Engine, Force.com).</li>
      <li><strong>Cloud Client Example:</strong> Thin client (Web browser / Chromebook), Thick client (Dropbox desktop), or Mobile client (Android/iOS app).</li>
      <li><strong>SLA (Service Level Agreement):</strong> A formal binding contract between a cloud provider and consumer defining guaranteed uptime (e.g., 99.9%), latency, security, support response, and penalty credits.</li>
      <li><strong>Four Deployment Models:</strong> Public Cloud, Private Cloud, Hybrid Cloud, and Community Cloud.</li>
      <li><strong>SaaS vs. PaaS (1 line):</strong> SaaS delivers ready-to-use software to end-users, whereas PaaS delivers a managed development and hosting platform for developers to build custom apps.</li>
      <li><strong>CDN (Content Delivery Network):</strong> A globally distributed network of edge caching servers that deliver static web content from the location closest to the user to reduce latency.</li>
      <li><strong>Google Translate:</strong> A cloud-hosted <strong>SaaS</strong> (Software as a Service) application (and API service) providing automated machine translation over the Internet.</li>
      <li><strong>Key difference between IaaS and PaaS:</strong> In IaaS the customer manages the OS, middleware, runtime, and apps; in PaaS the provider manages OS/middleware/runtime and the customer manages only application code and data.</li>
      <li><strong>Cloud Communication Protocol Example:</strong> HTTP/HTTPS, REST, SOAP, or TCP/IP.</li>
    </ol>`
  },
  {
    id: '2026-B2', year: '2025-26', group: 'Group B', qno: 'Q2', marks: 5, unit: 'Unit 2', topic: 'OVF (Open Virtualization Format)', type: 'Short Answer', status: 'Solved',
    question: 'What is OVF? Why is it important?',
    answer: `<p><strong>Open Virtualization Format (OVF)</strong> is an open, vendor-neutral packaging and distribution standard developed by the <strong>DMTF (Distributed Management Task Force)</strong> for virtual machines and virtual appliances.</p>
    <p><strong>Structure:</strong> An OVF package contains an XML descriptor file (<code>.ovf</code>) specifying CPU, memory, network, and OS metadata, one or more virtual disk files (e.g., <code>.vmdk</code>), and optional manifest (<code>.mf</code>) and X.509 digital certificate files. Archived as a single file, it becomes an <code>.ova</code> appliance.</p>
    <p><strong>Why OVF Is Important:</strong></p>
    <ul>
      <li><strong>Interoperability &amp; No Vendor Lock-In:</strong> Enables portable VM migration across VMware vSphere, VirtualBox, Xen, and KVM.</li>
      <li><strong>Security &amp; Integrity:</strong> Supports SHA checksums and digital signatures to verify images have not been tampered with.</li>
      <li><strong>Automated Multi-VM Deployment:</strong> Packages complex multi-tier cloud apps (Web + App + DB) into one reproducible deployment unit.</li>
      <li><strong>Optimized Distribution:</strong> Supports efficient compression for faster downloads over the cloud.</li>
    </ul>`
  },
  {
    id: '2026-B3', year: '2025-26', group: 'Group B', qno: 'Q3', marks: 5, unit: 'Unit 1', topic: 'Horizontal vs Vertical Scaling', type: 'Comparison', status: 'Solved',
    question: 'Differentiate between horizontal scaling and vertical scaling in cloud computing with examples.',
    answer: `<p><strong>Scaling</strong> adjusts computing capacity to meet changing workloads.</p>
    <table><thead><tr><th>Feature</th><th>Horizontal Scaling (Scale-Out)</th><th>Vertical Scaling (Scale-Up)</th></tr></thead><tbody>
      <tr><td><strong>Mechanism</strong></td><td>Adds more server/VM nodes to a resource pool behind a load balancer.</td><td>Adds more CPU, RAM, or disk to an existing single server.</td></tr>
      <tr><td><strong>Downtime</strong></td><td>Zero downtime (new nodes added seamlessly).</td><td>Usually requires brief reboot/downtime to resize hardware.</td></tr>
      <tr><td><strong>Limit</strong></td><td>Virtually unlimited (cloud-native elasticity).</td><td>Bounded by single physical machine hardware limits.</td></tr>
      <tr><td><strong>Fault Tolerance</strong></td><td>High — if one node fails, others continue serving traffic.</td><td>Lower — single server remains a Single Point of Failure (SPOF).</td></tr>
      <tr><td><strong>Example</strong></td><td>Scaling an AWS Auto Scaling Group from 2 EC2 instances to 10 instances during a sale; NoSQL (Cassandra, MongoDB).</td><td>Upgrading an AWS EC2 instance from <code>t3.medium</code> (4 GB RAM) to <code>t3.2xlarge</code> (32 GB RAM) for a monolithic SQL DB.</td></tr>
    </tbody></table>`
  },
  {
    id: '2026-B4', year: '2025-26', group: 'Group B', qno: 'Q4', marks: 5, unit: 'Unit 2', topic: 'Types of Virtualization', type: 'Short Answer', status: 'Solved',
    question: 'Explain different types of virtualization in cloud computing.',
    answer: `<p>Virtualization abstracts physical resources into logical pools. The four primary types prescribed in the syllabus are:</p>
    <ol>
      <li><strong>CPU / Server Virtualization:</strong> Partitions one physical server's CPU/RAM into multiple isolated Virtual Machines using a hypervisor (VMware ESXi, KVM, Xen). Includes Full Virtualization and Para-virtualization.</li>
      <li><strong>Storage Virtualization:</strong> Combines physical storage from multiple SAN/NAS arrays into one centrally managed logical volume (e.g., VMware VMFS, Amazon EBS/S3).</li>
      <li><strong>Application Virtualization:</strong> Encapsulates an application and its runtime dependencies into a portable container independent of the host OS (e.g., AppZero VAA, Microsoft App-V, JVM).</li>
      <li><strong>Access Virtualization:</strong> Abstracts how clients access apps/desktops across heterogeneous devices and networks (e.g., Citrix XenDesktop, VDI).</li>
    </ol>
    <p><em>(Additionally, Network Virtualization such as VLANs/SDN/VMware NSX decouples virtual networks from physical switches.)</em></p>`
  },
  {
    id: '2026-B5', year: '2025-26', group: 'Group B', qno: 'Q5', marks: 5, unit: 'Unit 2', topic: 'Hypervisor Type 1 vs Type 2', type: 'Comparison', status: 'Solved',
    question: 'Differentiate between Hypervisor Type 1 and Type 2.',
    answer: `<table><thead><tr><th>Criteria</th><th>Type 1 (Bare-Metal / Native)</th><th>Type 2 (Hosted)</th></tr></thead><tbody>
      <tr><td><strong>Architecture</strong></td><td>Installs directly on physical hardware with no Host OS.</td><td>Runs as a software program on top of a Host OS (Windows/Linux/macOS).</td></tr>
      <tr><td><strong>Performance</strong></td><td>High (near-native hardware speed, direct scheduling).</td><td>Lower (extra overhead from Host OS kernel).</td></tr>
      <tr><td><strong>Security</strong></td><td>Stronger isolation; minimal attack surface.</td><td>Vulnerable to Host OS crashes or malware.</td></tr>
      <tr><td><strong>Use Cases</strong></td><td>Production enterprise datacenters and public clouds.</td><td>Developer laptops, software testing, academic labs.</td></tr>
      <tr><td><strong>Examples</strong></td><td>VMware ESXi, Microsoft Hyper-V, Citrix XenServer, KVM.</td><td>Oracle VirtualBox, VMware Workstation, Parallels.</td></tr>
    </tbody></table>`
  },
  {
    id: '2026-B6', year: '2025-26', group: 'Group B', qno: 'Q6', marks: 5, unit: 'Unit 3', topic: 'Cloud Service Lifecycle Management', type: 'Short Answer', status: 'Solved',
    question: 'Explain the stages of Cloud Service Lifecycle Management.',
    answer: `<p>Cloud Service Lifecycle Management governs a cloud service through <strong>six structured stages</strong>:</p>
    <ol>
      <li><strong>Stage 1 — Service Template Definition:</strong> Create, update, and standardize VM/application blueprints used to instantiate services.</li>
      <li><strong>Stage 2 — SLA &amp; Contract Establishment:</strong> Define client relationships, availability targets, pricing, and compliance terms in an SLA.</li>
      <li><strong>Stage 3 — Deployment &amp; Runtime Provisioning:</strong> Instantiate and deploy the service offering onto cloud infrastructure.</li>
      <li><strong>Stage 4 — Operating Attribute Configuration:</strong> Set and modify runtime policies (autoscaling thresholds, security rules, access policies).</li>
      <li><strong>Stage 5 — Instance Management &amp; Maintenance:</strong> Continuous monitoring, incident response, patching, backups, reporting, and metered billing.</li>
      <li><strong>Stage 6 — Service Retirement:</strong> Safe decommissioning—data export/migration, secure media erasure, archiving, and contract closure/renewal.</li>
    </ol>`
  },
  {
    id: '2026-C7', year: '2025-26', group: 'Group C', qno: 'Q7', marks: 15, unit: 'Unit 3', topic: 'Cloud Governance', type: 'Long Answer', status: 'Solved',
    question: 'Explain the concept of Cloud Governance. Why is it critical for enterprises adopting Cloud Computing?',
    answer: `<p><strong>Cloud Governance</strong> is the comprehensive set of policies, processes, organizational roles, automated guardrails, and monitoring controls that direct how an enterprise procures, secures, operates, and optimizes cloud resources.</p>
    <h4>Core Pillars of Cloud Governance</h4>
    <ol>
      <li><strong>Financial / Cost Governance (FinOps):</strong> Budgets, tagging policies, idle-resource shutdowns, and showback/chargeback to stop runaway cloud bills.</li>
      <li><strong>Security &amp; Access Governance:</strong> Enforcing least-privilege IAM/RBAC, MFA, encryption at rest/in transit, and CSA shared-responsibility alignment.</li>
      <li><strong>Data &amp; Compliance Governance:</strong> Data classification, geographic residency (GDPR/HIPAA/PCI-DSS), retention rules, and audit trails.</li>
      <li><strong>Operational &amp; Lifecycle Governance:</strong> Standardized templates, change control, SLA monitoring, and safe decommissioning.</li>
      <li><strong>Vendor &amp; Risk Governance:</strong> Managing multi-cloud exit strategies, avoiding lock-in, and auditing CSP certifications.</li>
    </ol>
    <h4>Why Cloud Governance Is Critical for Enterprises</h4>
    <ul>
      <li><strong>Prevents Shadow IT:</strong> Stops employees from spinning up unapproved, unsecured cloud services with corporate data.</li>
      <li><strong>Controls Unpredictable OpEx:</strong> Self-service elasticity can accidentally generate massive monthly invoices without quotas and alerts.</li>
      <li><strong>Reduces Breach Surface:</strong> Misconfigured storage buckets (e.g., public S3) are the #1 cause of cloud breaches; automated policy guardrails prevent them.</li>
      <li><strong>Ensures Regulatory Compliance:</strong> Demonstrates continuous audit readiness to regulators and avoids heavy legal fines.</li>
      <li><strong>Aligns Cloud with Business Strategy:</strong> Guarantees consistent SLAs, disaster recovery, and predictable performance across hybrid/multi-cloud estates.</li>
    </ul>`
  },
  {
    id: '2026-C8', year: '2025-26', group: 'Group C', qno: 'Q8', marks: 15, unit: 'Unit 1', topic: 'Key Characteristics of Cloud Computing', type: 'Long Answer', status: 'Solved',
    question: 'What are the key characteristics of Cloud Computing? Explain each.',
    answer: `<p>According to <strong>NIST SP 800-145</strong>, a genuine cloud computing system must exhibit <strong>five essential characteristics</strong>:</p>
    <ol>
      <li><strong>On-Demand Self-Service:</strong> Consumers unilaterally provision compute, storage, and network resources automatically via web portals/APIs without human provider intervention. <em>Benefit:</em> Deployment time drops from weeks to seconds.</li>
      <li><strong>Broad Network Access:</strong> Capabilities are accessible over standard networks (HTTP/HTTPS) from heterogeneous thin (browsers, Chromebooks), thick (laptops), and mobile clients worldwide.</li>
      <li><strong>Resource Pooling (Multi-Tenancy):</strong> Physical and virtual resources are pooled to serve multiple customers dynamically based on demand, offering location independence and higher hardware utilization (70–85%).</li>
      <li><strong>Rapid Elasticity:</strong> Resources scale outward automatically during peak traffic (e.g., festival sales) and scale inward when demand falls, creating the illusion of infinite capacity.</li>
      <li><strong>Measured Service (Metered Billing):</strong> Automated telemetry meters CPU-hours, GB stored, and network transfer to provide transparent pay-as-you-go billing and resource optimization.</li>
    </ol>
    <p><em>Additional supporting characteristics:</em> High availability &amp; fault tolerance, virtualization-driven abstraction, automated resilience, and OpEx utility economics.</p>`
  },
  {
    id: '2026-C9', year: '2025-26', group: 'Group C', qno: 'Q9', marks: 15, unit: 'Unit 4', topic: 'Role of APIs in Cloud Computing', type: 'Long Answer', status: 'Solved',
    question: 'What is the role of APIs in cloud computing? Give examples.',
    answer: `<p>An <strong>Application Programming Interface (API)</strong> is a standardized contract of endpoints, protocols (REST/JSON, SOAP/XML, gRPC), and authentication tokens that allows software programs to communicate with and control cloud services programmatically.</p>
    <h4>Key Roles of APIs in Cloud Computing</h4>
    <ol>
      <li><strong>Automated Provisioning &amp; Orchestration:</strong> Enables Infrastructure as Code (Terraform, CloudFormation) to spin up VMs, load balancers, and networks automatically without clicking a UI.</li>
      <li><strong>Service Integration &amp; Mashups:</strong> Connects SaaS/PaaS/IaaS components together (e.g., an e-commerce app calling Stripe Payment API + AWS S3 API + Google Maps API).</li>
      <li><strong>Cross-Cloud Portability:</strong> Open abstraction APIs (such as <em>Simple Cloud API</em>) reduce vendor lock-in across providers.</li>
      <li><strong>Security &amp; Identity Federation:</strong> OAuth 2.0, OpenID Connect, and IAM APIs enforce token-based authentication and fine-grained authorization.</li>
      <li><strong>Monitoring, Telemetry &amp; Billing:</strong> CloudWatch and Azure Monitor APIs export real-time metrics, logs, and cost reports into dashboards.</li>
    </ol>
    <h4>Concrete Examples</h4>
    <ul>
      <li><strong>Infrastructure (IaaS) APIs:</strong> Amazon EC2 API, Amazon S3 REST API, OpenStack Nova API.</li>
      <li><strong>Platform (PaaS) APIs:</strong> Google App Engine APIs, Windows Azure Service Bus API, Force.com REST/SOAP API.</li>
      <li><strong>Application (SaaS) APIs:</strong> Google Maps API, Google Translate API, Gmail API, Salesforce CRM API.</li>
    </ul>`
  },
  {
    id: '2026-C10', year: '2025-26', group: 'Group C', qno: 'Q10', marks: 15, unit: 'Unit 3', topic: 'Multi-Tenancy in Cloud Computing', type: 'Long Answer', status: 'Solved',
    question: 'What is Multi-tenancy in Cloud Computing? How is it achieved and what are the challenges?',
    answer: `<p><strong>Multi-tenancy</strong> is a cloud architecture in which a single physical infrastructure, software instance, or database serves multiple independent customer organizations (<strong>tenants</strong>) concurrently, while keeping each tenant's data, configuration, and user access strictly isolated.</p>
    <h4>How Multi-Tenancy Is Achieved</h4>
    <ul>
      <li><strong>At IaaS Layer:</strong> Hypervisors (ESXi, KVM, Xen) partition physical CPU/RAM into isolated VMs; Virtual Private Clouds (VPCs) and VLANs isolate network traffic.</li>
      <li><strong>At PaaS Layer:</strong> Sandboxed containers/runtimes (e.g., Google App Engine sandbox, Force.com metadata engine) enforce memory/CPU quotas per tenant.</li>
      <li><strong>At SaaS / Database Layer:</strong> Three standard models: (1) <em>Separate Databases</em> (highest isolation), (2) <em>Shared Database, Separate Schemas</em>, or (3) <em>Shared Database, Shared Schema</em> with a mandatory <code>Tenant_ID</code> column on every row.</li>
    </ul>
    <h4>Key Challenges of Multi-Tenancy</h4>
    <ol>
      <li><strong>Data Leakage &amp; Isolation Bugs:</strong> A missing <code>WHERE tenant_id = ?</code> filter or VM escape flaw can expose one customer's data to another.</li>
      <li><strong>Noisy Neighbor Effect:</strong> One tenant consuming excessive CPU/disk IOPS can degrade performance for co-located tenants unless strict QoS quotas are enforced.</li>
      <li><strong>Side-Channel Attacks:</strong> Shared L2/L3 CPU caches can leak cryptographic keys across co-resident VMs.</li>
      <li><strong>Customization Complexity:</strong> Supporting per-tenant UI branding, workflows, and compliance rules without forking the codebase.</li>
      <li><strong>Zero-Downtime Maintenance:</strong> Upgrading a shared SaaS instance affects all tenants simultaneously.</li>
    </ol>`
  },
  {
    id: '2026-C11', year: '2025-26', group: 'Group C', qno: 'Q11', marks: 15, unit: 'Unit 4', topic: 'SOA and Enterprise Service Bus (ESB)', type: 'Long Answer', status: 'Solved',
    question: 'Explain Service Oriented Architecture (SOA) and Enterprise Service Bus (ESB) in cloud.',
    answer: `<p><strong>Service-Oriented Architecture (SOA)</strong> structures cloud and enterprise software as loosely coupled, reusable, platform-independent <strong>services</strong> communicating via standardized XML/JSON messages over HTTP/HTTPS.</p>
    <h4>SOA Core Roles &amp; Principles</h4>
    <ul>
      <li><strong>Service Provider:</strong> Hosts the service and publishes its XML interface contract (<strong>WSDL</strong>).</li>
      <li><strong>Service Registry:</strong> Searchable directory (<strong>UDDI</strong>) where services are discovered.</li>
      <li><strong>Service Consumer:</strong> Discovers and invokes the service via <strong>SOAP</strong> or <strong>REST</strong>.</li>
      <li><strong>Key Principles:</strong> Loose coupling, service contract, abstraction, reusability, composability, and statelessness.</li>
    </ul>
    <h4>Enterprise Service Bus (ESB)</h4>
    <p>An <strong>ESB</strong> is the centralized middleware integration backbone in SOA that replaces messy point-to-point connections (<code>N(N-1)/2</code> links) with a single unified bus (<code>N</code> links). Every application, database, and cloud API plugs into the ESB.</p>
    <ul>
      <li><strong>Message Routing:</strong> Content-based and rule-based delivery to the right service endpoint.</li>
      <li><strong>Protocol Mediation:</strong> Translates seamlessly between SOAP, REST, HTTP, JMS, and SMTP.</li>
      <li><strong>Data Transformation:</strong> Converts message schemas (e.g., legacy XML ↔ modern JSON).</li>
      <li><strong>Security, Queuing &amp; Reliability:</strong> Centralizes authentication, logging, throttling, and asynchronous Event-Driven SOA messaging.</li>
    </ul>`
  },

  // ==================== 2024-2025 (PEC-CS701B / PEC-IT701C) ====================
  {
    id: '2025-A1', year: '2024-25', group: 'Group A', qno: 'Q1 (I–XII)', marks: 10, unit: 'All Units', topic: 'Very Short Answers (1 Mark Each)', type: 'Short / 1-Mark', status: 'Solved',
    question: 'Answer any ten: (I) What are Hypervisors? (II) What type of computing network is used in cloud computing? (III) Data stored in an SQL Azure database is accessed using the _____ protocol. (IV) What is Microsoft Azure? (V) What are the various service models in cloud computing? (VI) What are cloud storage levels? (VII) In Cloud platform IDaaS stands for _____. (VIII) Role of identity management in data protection? (IX) What is hybrid cloud? (X) Hardware resources available in IaaS? (XI) Salesforce.com is a _____ platform and is known as _____ Relationship Management software. (XII) Two key mechanisms for protecting data in the cloud.',
    answer: `<ol>
      <li><strong>Hypervisors:</strong> Virtual Machine Monitors (VMM) that create, run, and isolate multiple virtual machines on a single physical host.</li>
      <li><strong>Computing Network:</strong> Distributed / Internet-based (TCP/IP, WAN/LAN) high-speed packet-switched networks (and Software-Defined Networks / SDN).</li>
      <li><strong>SQL Azure Protocol:</strong> <strong>TDS (Tabular Data Stream)</strong> protocol.</li>
      <li><strong>Microsoft Azure:</strong> Microsoft's public cloud computing platform offering IaaS, PaaS, and SaaS services (compute, storage, SQL Azure, AppFabric, CDN).</li>
      <li><strong>Service Models:</strong> IaaS (Infrastructure as a Service), PaaS (Platform as a Service), and SaaS (Software as a Service).</li>
      <li><strong>Cloud Storage Levels:</strong> File-level, Block-level, and Object-level (Dataset) storage.</li>
      <li><strong>IDaaS:</strong> <strong>Identity as a Service</strong>.</li>
      <li><strong>Role of Identity Management:</strong> Authenticates users, enforces RBAC/least-privilege authorization, enables SSO/MFA, and prevents unauthorized data access.</li>
      <li><strong>Hybrid Cloud:</strong> A cloud combining two or more distinct clouds (typically Private + Public) linked for data/app portability and cloud bursting.</li>
      <li><strong>IaaS Hardware Resources:</strong> Virtualized servers (CPUs/RAM), storage arrays/volumes, network switches, routers, firewalls, and load balancers.</li>
      <li><strong>Salesforce.com:</strong> A <strong>SaaS (Cloud)</strong> platform known as <strong>Customer</strong> Relationship Management (CRM) software.</li>
      <li><strong>Two Key Data Protection Mechanisms:</strong> Any two of: <strong>Encryption</strong>, <strong>Access Control</strong>, <strong>Authentication</strong>, <strong>Authorization</strong>, and <strong>Auditing</strong>.</li>
    </ol>`
  },
  {
    id: '2025-B2', year: '2024-25', group: 'Group B', qno: 'Q2', marks: 5, unit: 'Unit 2', topic: 'SaaS vs PaaS Comparison', type: 'Comparison', status: 'Solved',
    question: 'Write the differences of the SaaS and PaaS cloud computing.',
    answer: `<table><thead><tr><th>Dimension</th><th>SaaS (Software as a Service)</th><th>PaaS (Platform as a Service)</th></tr></thead><tbody>
      <tr><td><strong>What is Delivered</strong></td><td>Complete, ready-to-use end-user applications over a browser.</td><td>Managed OS, runtime, databases, and tools to build/deploy apps.</td></tr>
      <tr><td><strong>Target Users</strong></td><td>Business and general end-users.</td><td>Software developers and architects.</td></tr>
      <tr><td><strong>User Control</strong></td><td>Minimal (user settings &amp; data only).</td><td>Full control over custom application code and data.</td></tr>
      <tr><td><strong>Customization</strong></td><td>Configuration only (no source code access).</td><td>Complete custom coding, APIs, and business logic.</td></tr>
      <tr><td><strong>Examples</strong></td><td>Gmail, Salesforce.com, Office 365, Google Docs.</td><td>Google App Engine, Force.com, Heroku, Windows Azure.</td></tr>
    </tbody></table>`
  },
  {
    id: '2025-B3', year: '2024-25', group: 'Group B', qno: 'Q3', marks: 5, unit: 'Unit 2', topic: 'Dark Web and Deep Web', type: 'Short Answer', status: 'Solved',
    question: 'Explain Dark Web and Deep Web with proper example.',
    answer: `<p>The Internet has three layers: the <strong>Surface Web</strong> (indexed by Google/Bing), the <strong>Deep Web</strong>, and the <strong>Dark Web</strong>.</p>
    <ul>
      <li><strong>Deep Web:</strong> All web pages <em>not indexed</em> by standard search engines because they sit behind logins, paywalls, or dynamic database queries (~90%+ of web content). It is completely legal and used daily. <em>Examples:</em> Online banking portals, private Gmail inboxes, university exam portals, hospital patient records.</li>
      <li><strong>Dark Web:</strong> A tiny, intentionally hidden subset of the Deep Web hosted on encrypted overlay networks requiring specialized anonymizing software like <strong>Tor</strong> (<code>.onion</code> sites) or I2P. <em>Examples:</em> Whistleblower portals (e.g., SecureDrop, ProPublica Tor site), privacy-focused journalism, as well as illicit black markets.</li>
    </ul>`
  },
  {
    id: '2025-B4', year: '2024-25', group: 'Group B', qno: 'Q4', marks: 5, unit: 'Unit 1', topic: 'Cloud Reference Model', type: 'Architecture / Diagram', status: 'Solved',
    question: 'Discuss the cloud reference model. Draw a picture.',
    answer: `<p>The <strong>Cloud Reference Model</strong> (CSA / NIST) organizes cloud computing into three hierarchical delivery layers — <strong>IaaS</strong> at the base, <strong>PaaS</strong> in the middle, and <strong>SaaS</strong> at the top — sitting atop physical datacenter facilities and hardware. Each higher layer inherits the capabilities (and underlying risks) of the layer beneath it while increasing abstraction for the consumer.</p>
    <ul>
      <li><strong>IaaS Layer:</strong> Facilities → Hardware → Abstraction/Virtualization → Core Connectivity.</li>
      <li><strong>PaaS Layer:</strong> Adds Integration &amp; Middleware, Application Runtimes, APIs, and Dev Frameworks.</li>
      <li><strong>SaaS Layer:</strong> Adds Complete Applications, Presentation/UI, and End-user Access.</li>
    </ul>
    <p><em>Diagram Reference:</em> Draw the 3-tier stacked pyramid/rectangle diagram from <a href="unit-1.html#u1-service-models">Unit 1 Figure 1.3</a> (and CSA security boundaries in <a href="unit-3.html#u3-security">Unit 3 Figure 3.2</a>).</p>`
  },
  {
    id: '2025-B5', year: '2024-25', group: 'Group B', qno: 'Q5', marks: 5, unit: 'Unit 3', topic: 'Factors for Securing a Cloud System', type: 'Short Answer', status: 'Solved',
    question: 'What factors need to be analyzed for securing a cloud computing system?',
    answer: `<ol>
      <li><strong>Shared Responsibility &amp; Security Boundary:</strong> Clearly identifying what the CSP secures vs. what the customer must secure (IaaS/PaaS/SaaS).</li>
      <li><strong>Data Protection &amp; Encryption:</strong> Strong encryption at rest (AES-256), in transit (TLS 1.3), and secure key management (HSM/CMK).</li>
      <li><strong>Identity &amp; Access Management (IAM):</strong> Strong authentication (MFA), RBAC least-privilege policies, and federated SSO.</li>
      <li><strong>Multi-Tenancy Isolation:</strong> Protecting against VM escape, side-channel attacks, and cross-tenant data leakage.</li>
      <li><strong>Data Location, Compliance &amp; Auditing:</strong> Verifying geographic sovereignty, GDPR/HIPAA/ISO-27001 compliance, immutable audit logs, and disaster recovery SLAs.</li>
    </ol>`
  },
  {
    id: '2025-B6', year: '2024-25', group: 'Group B', qno: 'Q6', marks: 5, unit: 'Unit 1', topic: 'Compliance as a Service (CaaS)', type: 'Short Answer', status: 'Solved',
    question: 'Write short notes on Compliance as a Service (CaaS).',
    answer: `<p><strong>Compliance as a Service (CaaS)</strong> is a cloud-delivered model that helps organizations continuously monitor, audit, and prove adherence to legal and industry regulatory standards (such as <strong>HIPAA, PCI-DSS, GDPR, SOX, ISO 27001</strong>).</p>
    <ul>
      <li><strong>Capabilities:</strong> Automated policy checks, real-time configuration drift alerts, continuous audit-log collection, encryption verification, and one-click compliance reporting.</li>
      <li><strong>Benefits:</strong> Reduces manual audit cost, eliminates human error across rapidly changing cloud resources, and minimizes regulatory penalty risk.</li>
    </ul>`
  },
  {
    id: '2025-C7', year: '2024-25', group: 'Group C', qno: 'Q7', marks: 15, unit: 'Unit 1', topic: 'Deployment Models and Service Models', type: 'Long Answer', status: 'Solved',
    question: 'Discuss various deployment models and service models in cloud computing with proper example.',
    answer: `<p><strong>Part 1 — Four Deployment Models (NIST):</strong></p>
    <ul>
      <li><strong>Public Cloud:</strong> Open to the general public, owned by a third-party CSP, pay-per-use multi-tenant (e.g., AWS, Azure, GCP).</li>
      <li><strong>Private Cloud:</strong> Exclusive to one organization (on-premises or hosted), maximum security/control (e.g., VMware vSphere, OpenStack).</li>
      <li><strong>Community Cloud:</strong> Shared by organizations with common regulatory/mission goals (e.g., MeghRaj Govt Cloud, AWS GovCloud).</li>
      <li><strong>Hybrid Cloud:</strong> Combines Private + Public clouds with portability and cloud bursting (e.g., bank storing KYC privately and running web storefront on AWS).</li>
    </ul>
    <p><strong>Part 2 — Three Service Models (SPI):</strong></p>
    <ul>
      <li><strong>IaaS:</strong> Virtualized servers, storage, and networking; customer manages OS &amp; apps (e.g., Amazon EC2, S3, Rackspace).</li>
      <li><strong>PaaS:</strong> Managed OS, runtime, DB, and dev tools; customer manages code &amp; data (e.g., Google App Engine, Force.com, Heroku).</li>
      <li><strong>SaaS:</strong> Ready-to-use browser software; provider manages full stack (e.g., Gmail, Salesforce.com, Office 365).</li>
    </ul>`
  },
  {
    id: '2025-C8', year: '2024-25', group: 'Group C', qno: 'Q8 (a, b, c)', marks: 15, unit: 'Unit 2', topic: 'PaaS Categories, Salesforce.com vs Force.com, Drupal', type: 'Long Answer', status: 'Solved',
    question: '(a) What are the different categories of services offered in PaaS? [5] (b) Describe various services offered on salesforce.com and force.com, and differentiate them. [6] (c) Write about the utilities of Drupal Framework. [4]',
    answer: `<p><strong>(a) Categories of Services in PaaS [5]:</strong></p>
    <ol>
      <li><em>Application Development &amp; Design:</em> Cloud IDEs, SDKs, visual builders.</li>
      <li><em>Testing, Versioning &amp; Staging:</em> Automated test suites, source control, CI/CD.</li>
      <li><em>Deployment &amp; Hosting:</em> Autoscaling runtimes, load balancing, container orchestration.</li>
      <li><em>Database &amp; Integration Middleware:</em> Managed SQL/NoSQL DBs, message queues, REST/SOAP connectors.</li>
      <li><em>Team Collaboration &amp; Governance:</em> Role-based developer workflows, monitoring, and billing telemetry.</li>
    </ol>
    <p><strong>(b) Salesforce.com vs. Force.com [6]:</strong></p>
    <ul>
      <li><strong>Salesforce.com (SaaS):</strong> Ready-to-use multi-tenant CRM offering Sales Cloud, Service Cloud, Marketing Cloud, Chatter, and Analytics for sales/support teams.</li>
      <li><strong>Force.com (PaaS):</strong> Developer platform beneath Salesforce offering the <strong>Apex</strong> language, <strong>Visualforce</strong> UI framework, multi-tenant metadata DB, workflow automation, and AppExchange publishing to build custom cloud apps.</li>
      <li><strong>Difference:</strong> Salesforce.com is for end-users (CRM consumption); Force.com is for developers (custom application creation).</li>
    </ul>
    <p><strong>(c) Utilities of Drupal Framework [4]:</strong> Open-source PHP CMS/PaaS framework used for enterprise web portals. Key utilities: modular plugin ecosystem, flexible content taxonomy, fine-grained RBAC security, multi-site management, SEO-friendly URLs, and REST/JSON API extensibility.</p>`
  },
  {
    id: '2025-C9', year: '2024-25', group: 'Group C', qno: 'Q9 (a, b, c)', marks: 15, unit: 'Unit 2', topic: 'Virtualization Role, Types & Mobility Patterns', type: 'Long Answer', status: 'Solved',
    question: '(a) What is the role of virtualization in cloud computing service architecture? [5] (b) Mention the types of virtualization techniques used in cloud computing. [5] (c) Write the name of all mobility patterns in cloud virtualization techniques. [5]',
    answer: `<p><strong>(a) Role of Virtualization [5]:</strong> Virtualization is the core enabler of cloud computing—it decouples software from physical hardware, enabling <strong>resource pooling</strong> (multi-tenancy), <strong>rapid elasticity</strong> (spinning up VMs in seconds), <strong>server consolidation</strong> (raising utilization from 15% to 80%), <strong>fault isolation</strong>, and <strong>live workload migration</strong> (vMotion) with zero downtime.</p>
    <p><strong>(b) Types of Virtualization [5]:</strong> (1) Access Virtualization, (2) Application Virtualization, (3) CPU / Server Virtualization (Full &amp; Para-virtualization), (4) Storage Virtualization (Block &amp; File), and (5) Network Virtualization.</p>
    <p><strong>(c) All 8 Mobility Patterns [5]:</strong></p>
    <ul>
      <li><strong>P2V:</strong> Physical to Virtual</li>
      <li><strong>V2V:</strong> Virtual to Virtual</li>
      <li><strong>V2P:</strong> Virtual to Physical</li>
      <li><strong>P2P:</strong> Physical to Physical</li>
      <li><strong>D2C:</strong> Datacenter to Cloud</li>
      <li><strong>C2C:</strong> Cloud to Cloud</li>
      <li><strong>C2D:</strong> Cloud to Datacenter</li>
      <li><strong>D2D:</strong> Datacenter to Datacenter</li>
    </ul>`
  },
  {
    id: '2025-C10', year: '2024-25', group: 'Group C', qno: 'Q10 (a, b)', marks: 15, unit: 'Unit 4', topic: 'SOA & SOA Protocol Stack', type: 'Long Answer', status: 'Solved',
    question: '(a) What is Service Oriented Architecture (SOA)? [5] (b) For an SOA discuss the protocol stack and show the relationship of each protocol to its function. [10]',
    answer: `<p><strong>(a) Service-Oriented Architecture (SOA) [5]:</strong> An architectural paradigm organizing distributed software into loosely coupled, reusable, platform-independent services communicating via standardized messages (Publish–Find–Bind between Provider, Registry, and Consumer).</p>
    <p><strong>(b) SOA Protocol Stack &amp; Function Mapping [10]:</strong></p>
    <table><thead><tr><th>Layer</th><th>Protocols / Standards</th><th>Function</th></tr></thead><tbody>
      <tr><td><strong>1. Transport</strong></td><td>HTTP, HTTPS, SMTP, TCP/IP</td><td>Moves raw message packets reliably across the network.</td></tr>
      <tr><td><strong>2. XML Messaging</strong></td><td>SOAP, REST, XML, JSON</td><td>Formats structured request/response envelopes independently of OS/language.</td></tr>
      <tr><td><strong>3. Service Description</strong></td><td>WSDL</td><td>Defines the service interface contract—operations, input/output types, and endpoint URL.</td></tr>
      <tr><td><strong>4. Discovery &amp; QoS</strong></td><td>UDDI, WS-Security, WS-Policy, WS-ReliableMessaging</td><td>Publishes/discovers services in a registry and enforces encryption, auth, and reliability.</td></tr>
      <tr><td><strong>5. Orchestration</strong></td><td>WS-BPEL</td><td>Composes multiple individual services into end-to-end automated business workflows.</td></tr>
    </tbody></table>`
  },
  {
    id: '2025-C11', year: '2024-25', group: 'Group C', qno: 'Q11 (a, b, c)', marks: 15, unit: 'Unit 2', topic: 'Google App Engine, Azure Elements & AppFabric ACS', type: 'Long Answer', status: 'Solved',
    question: '(a) Main features of Google App Engine & web hosting features [5] (b) Main elements of Microsoft Azure cloud service [5] (c) Discuss secure access control mechanisms of Microsoft AppFabric service [5]',
    answer: `<p><strong>(a) Google App Engine (GAE) [5]:</strong> PaaS platform supporting Python, Java, Go, PHP. Features: automatic horizontal scaling &amp; load balancing, sandboxed execution, Cloud Datastore (NoSQL), Memcache, Task Queues, Cron jobs. <em>Web hosting features:</em> Custom domain SSL mapping, traffic splitting/versioning, zero-server maintenance, built-in Google Accounts auth, and free-tier quotas.</p>
    <p><strong>(b) Main Elements of Microsoft Azure [5]:</strong> (1) <strong>Windows Azure Compute</strong> (Web/Worker/VM Roles), (2) <strong>Windows Azure Storage</strong> (Blobs, Tables, Queues), (3) <strong>Fabric Controller</strong> (automated datacenter OS &amp; self-healing), (4) <strong>SQL Azure</strong> (cloud RDBMS via TDS), (5) <strong>Windows Azure AppFabric</strong> (Service Bus + ACS), and (6) <strong>Azure CDN</strong>.</p>
    <p><strong>(c) Microsoft AppFabric Access Control Service (ACS) [5]:</strong> Provides <strong>claims-based federated identity and access control</strong>. Instead of each app managing user passwords, ACS acts as a Security Token Service (STS) integrating with enterprise Active Directory, Windows Live ID, Google, and Facebook via <strong>SAML, OAuth, and WS-Federation</strong>. ACS authenticates the user, evaluates transformation rules, and issues a cryptographically signed security token containing user claims (roles/permissions) to the cloud app.</p>`
  },

  // ==================== 2023-2024 (PEC-CS701B / PEC-IT701C) ====================
  {
    id: '2024-A1', year: '2023-24', group: 'Group A', qno: 'Q1 (I–XII)', marks: 10, unit: 'All Units', topic: 'MCQs (1 Mark Each)', type: 'MCQ', status: 'Solved',
    question: 'MCQs (any 10): (I) Architectural standards working with cloud? (II) Transmitting structured data over network? (III) How edge computing reduces latency? (IV) Correct statement about cloud computing? (V) Correct statement on cloud opportunities/SLA? (VI) Key mechanism for protecting data? (VII) Security characteristic ensuring data is not altered? (VIII) IaaS provider option (EC1/EC2/EC10/Hybrid)? (IX) Technology behind cloud platform? (X) Wrong statement on cloud vulnerabilities? (XI) Wrong statement on SOA? (XII) Example of PaaS service?',
    answer: `<ol>
      <li><strong>(I) d) All of the mentioned</strong> (Web-app frameworks, SOA, Standardized web services).</li>
      <li><strong>(II) c) Both a) &amp; b)</strong> (JSON and XML).</li>
      <li><strong>(III) a) By placing computing resources closer to the users</strong>.</li>
      <li><strong>(IV) d) All of the mentioned</strong> (Cloud abstracts systems via pooling/sharing; references abstraction &amp; virtualization).</li>
      <li><strong>(V) a) Cloud computing presents new opportunities to users and developers</strong> (SLAs are a major—not small—aspect, and cloud strongly impacts licensing).</li>
      <li><strong>(VI) d) All of the mentioned</strong> (Access control, Auditing, Authentication).</li>
      <li><strong>(VII) d) Integrity</strong> (ensures data is not altered by unauthorized parties).</li>
      <li><strong>(VIII) b) EC2</strong> (Amazon Elastic Compute Cloud).</li>
      <li><strong>(IX) d) All of the above</strong> (Virtualization, SOA, Grid Computing).</li>
      <li><strong>(X) c) Cloud computing doesn't have vulnerabilities associated with Internet applications</strong> (WRONG statement — cloud apps DO face Internet vulnerabilities!).</li>
      <li><strong>(XI) b) SOA provides access to reusable web services over an SMTP network</strong> (WRONG statement — SOA primarily uses HTTP/HTTPS, not SMTP as its main service network).</li>
      <li><strong>(XII) d) All of the above</strong> (Heroku, AWS Elastic Beanstalk, Windows Azure).</li>
    </ol>`
  },
  {
    id: '2024-B2', year: '2023-24', group: 'Group B', qno: 'Q2', marks: 5, unit: 'Unit 1', topic: 'Deployment Models in Cloud Computing', type: 'Short Answer', status: 'Solved',
    question: 'Explain different models for deployment in cloud computing.',
    answer: `<p>The four NIST deployment models are: <strong>Public Cloud</strong> (open multi-tenant CSP infrastructure like AWS/Azure), <strong>Private Cloud</strong> (single-organization dedicated infrastructure like OpenStack/vSphere), <strong>Community Cloud</strong> (shared by organizations with common compliance/mission like government clouds), and <strong>Hybrid Cloud</strong> (integrated Private + Public enabling cloud bursting and data segmentation).</p>`
  },
  {
    id: '2024-B3', year: '2023-24', group: 'Group B', qno: 'Q3', marks: 5, unit: 'Unit 3', topic: 'Security Aspects of Cloud', type: 'Short Answer', status: 'Solved',
    question: 'Explain the security aspects of the cloud.',
    answer: `<p>Cloud security addresses: (1) <strong>CIA Triad</strong> (Confidentiality, Integrity, Availability), (2) <strong>Shared Responsibility / CSA Security Boundaries</strong> across IaaS/PaaS/SaaS, (3) <strong>Data Security</strong> (encryption at rest &amp; in transit, brokered storage access), (4) <strong>Identity &amp; Access Management</strong> (MFA, RBAC, SSO/SAML), (5) <strong>Multi-Tenancy Isolation</strong>, and (6) <strong>Compliance &amp; Auditing</strong> (GDPR, HIPAA, ISO 27001).</p>`
  },
  {
    id: '2024-B4', year: '2023-24', group: 'Group B', qno: 'Q4', marks: 5, unit: 'Unit 1', topic: 'On-Demand Functionality', type: 'Short Answer', status: 'Solved',
    question: 'What is on-demand functionality? How is it provided in cloud computing?',
    answer: `<p><strong>On-demand self-service</strong> is the ability for consumers to provision or release computing resources (VMs, storage, databases) automatically whenever needed without human intervention from the provider.</p>
    <p><strong>How it is provided:</strong> Through automated self-service web portals (AWS Console, Azure Portal), REST APIs, virtualization hypervisors that spin up pre-built VM templates in seconds, resource pools, and automated metering/billing engines.</p>`
  },
  {
    id: '2024-B5', year: '2023-24', group: 'Group B', qno: 'Q5', marks: 5, unit: 'Unit 1', topic: 'Cloud Computing vs Mobile Computing', type: 'Comparison', status: 'Solved',
    question: 'What are the differences between cloud computing and mobile computing?',
    answer: `<table><thead><tr><th>Parameter</th><th>Cloud Computing</th><th>Mobile Computing</th></tr></thead><tbody>
      <tr><td><strong>Core Concept</strong></td><td>Delivering centralized, pooled compute/storage services over the Internet.</td><td>Using portable battery-powered devices (smartphones/tablets) to access/process data on the move.</td></tr>
      <tr><td><strong>Processing Power</strong></td><td>Virtually unlimited elastic datacenter servers.</td><td>Constrained by mobile CPU, RAM, and battery life.</td></tr>
      <tr><td><strong>Connectivity</strong></td><td>High-speed broadband/fiber datacenter links.</td><td>Wireless cellular (4G/5G) and Wi-Fi with variable bandwidth.</td></tr>
      <tr><td><strong>Relationship</strong></td><td>Acts as the powerful backend (e.g., AWS/GCP).</td><td>Acts as the portable frontend client (together forming Mobile Cloud Computing).</td></tr>
    </tbody></table>`
  },
  {
    id: '2024-B6', year: '2023-24', group: 'Group B', qno: 'Q6', marks: 5, unit: 'Unit 4', topic: 'Cloud Storage Levels', type: 'Short Answer', status: 'Solved',
    question: 'What are the Cloud Storage Levels?',
    answer: `<p>Cloud storage is organized into three primary architectural levels:</p>
    <ol>
      <li><strong>File-Level Storage:</strong> Hierarchical directory/file tree accessed via NFS/SMB protocols (e.g., Amazon EFS, Azure Files).</li>
      <li><strong>Block-Level Storage:</strong> Fixed-size raw disk blocks attached to VMs for OS boot disks and high-IOPS databases (e.g., Amazon EBS, SAN).</li>
      <li><strong>Object-Level (Dataset) Storage:</strong> Flat namespace storing unstructured blobs with metadata and unique keys accessed via HTTP/REST APIs (e.g., Amazon S3, Azure Blob Storage, Google Cloud Storage).</li>
    </ol>`
  },
  {
    id: '2024-C7', year: '2023-24', group: 'Group C', qno: 'Q7', marks: 15, unit: 'Unit 3', topic: 'Network Management & NMS Features', type: 'Long Answer', status: 'Solved',
    question: 'What is network management? What are the salient features of Network Management Software (NMS)? [7+8]',
    answer: `<p><strong>Network Management [7]:</strong> The discipline of administering, monitoring, configuring, troubleshooting, and securing physical and virtualized cloud networks to guarantee SLA availability, optimal latency, and security across distributed nodes using SNMP, NetFlow, and Syslog.</p>
    <p><strong>Salient Features of NMS (ISO FCAPS Model) [8]:</strong></p>
    <ol>
      <li><strong>Fault Management:</strong> Real-time outage detection, root-cause analysis, and alerting.</li>
      <li><strong>Configuration Management:</strong> Auto-discovery of topology, versioned configs, and automated rollbacks.</li>
      <li><strong>Accounting Management:</strong> Metering bandwidth and tenant usage for chargeback/billing.</li>
      <li><strong>Performance Management:</strong> Tracking latency, jitter, throughput, and capacity planning.</li>
      <li><strong>Security Management:</strong> ACL/firewall enforcement, intrusion alerts, and compliance auditing.</li>
    </ol>
    <p><em>Enterprise Examples:</em> IBM Tivoli, HP OpenView, Microsoft System Center, CA Spectrum.</p>`
  },
  {
    id: '2024-C8', year: '2023-24', group: 'Group C', qno: 'Q8 (a, b)', marks: 15, unit: 'Unit 2', topic: 'CRM, Salesforce & Microsoft Azure', type: 'Long Answer', status: 'Solved',
    question: '(a) What is CRM? Why Salesforce is chosen as CRM? What are technologies used by Salesforce? [3+2+5] (b) What is Microsoft Azure? [5]',
    answer: `<p><strong>(a) CRM &amp; Salesforce [3+2+5]:</strong></p>
    <ul>
      <li><strong>CRM (Customer Relationship Management):</strong> Software strategy and platform for managing all company interactions with current and prospective customers (sales pipeline, leads, support tickets, analytics).</li>
      <li><strong>Why Salesforce:</strong> 100% cloud SaaS (zero hardware setup), scalable multi-tenant architecture, rich AppExchange ecosystem, mobile access, and automatic upgrades.</li>
      <li><strong>Technologies used by Salesforce:</strong> Multi-tenant metadata-driven relational database, <strong>Force.com</strong> PaaS engine, <strong>Apex</strong> (Java-like backend language), <strong>Visualforce / Lightning</strong> UI frameworks, SOQL/SOSL query languages, and REST/SOAP web APIs.</li>
    </ul>
    <p><strong>(b) Microsoft Azure [5]:</strong> Microsoft's public cloud platform (originally Windows Azure) delivering IaaS, PaaS, and SaaS—comprising Compute (Web/Worker/VM roles), Storage (Blobs/Tables/Queues), Fabric Controller, SQL Azure (TDS), AppFabric (Service Bus &amp; ACS), and global CDN.</p>`
  },
  {
    id: '2024-C9', year: '2023-24', group: 'Group C', qno: 'Q9 (a, b)', marks: 15, unit: 'Unit 3', topic: 'CSA Model & Cloud Adoption Precautions', type: 'Long Answer', status: 'Solved',
    question: '(a) What are key points to Cloud Security Alliance (CSA) Model? [8] (b) What are the precautions that a user must consider before going for cloud computing? Discuss in details. [7]',
    answer: `<p><strong>(a) Key Points of CSA Model [8]:</strong></p>
    <ul>
      <li>Maps security controls directly onto the SPI stack (IaaS → PaaS → SaaS).</li>
      <li>Defines explicit <strong>Security Boundaries</strong> separating CSP responsibility (below boundary) from Customer responsibility (above boundary).</li>
      <li>Each higher layer inherits capabilities <em>and</em> vulnerabilities of layers below it (IaaS has lowest built-in security; SaaS has highest).</li>
      <li>Uses <strong>Security Mapping</strong> to align cloud controls with compliance standards (ISO 27001, PCI-DSS, HIPAA) and SLA terms.</li>
    </ul>
    <p><strong>(b) Precautions Before Adopting Cloud Computing [7]:</strong> (1) Verify SLA uptime, penalties, and exit/data-portability clauses; (2) Assess data sensitivity and regulatory residency laws; (3) Demand strong encryption (at rest &amp; in transit) and customer-controlled keys; (4) Check vendor security certifications (SOC 2, ISO 27001); (5) Evaluate multi-tenancy isolation and backup/DR plans; (6) Estimate total cost of ownership (TCO) including egress bandwidth fees; (7) Plan IAM, MFA, and staff training.</p>`
  },
  {
    id: '2024-C10', year: '2023-24', group: 'Group C', qno: 'Q10 (a, b)', marks: 15, unit: 'Unit 1', topic: 'Hybrid Cloud Advantages & Disadvantages', type: 'Long Answer', status: 'Solved',
    question: '(a) What is hybrid cloud? [5] (b) What are advantages and disadvantages of hybrid cloud? [5+5]',
    answer: `<p><strong>(a) Hybrid Cloud [5]:</strong> A cloud deployment integrating two or more distinct clouds (typically an on-premises Private Cloud + a Public Cloud like AWS/Azure) via secure networking and orchestration tools so data and apps move seamlessly (e.g., Cloud Bursting).</p>
    <p><strong>(b) Advantages [5]:</strong> (1) Cost optimization (baseline on private, burst to public); (2) High security &amp; compliance (sensitive data stays private); (3) Elasticity &amp; scalability for peak loads; (4) Business continuity &amp; disaster recovery; (5) Gradual legacy migration.</p>
    <p><strong>Disadvantages [5]:</strong> (1) Architectural &amp; networking complexity (VPNs, latency); (2) Higher management overhead across two environments; (3) Complex security boundary enforcement; (4) Potential compatibility/API mismatch between private &amp; public clouds; (5) Data egress transfer costs.</p>`
  },
  {
    id: '2024-C11', year: '2023-24', group: 'Group C', qno: 'Q11 (a, b)', marks: 15, unit: 'Unit 1', topic: 'Amazon EC2 vs Amazon S3', type: 'Long Answer', status: 'Solved',
    question: '(a) What is Amazon EC2? [5] (b) What are Amazon S3? Differentiate between EC2 vs. S3? [6+4]',
    answer: `<p><strong>(a) Amazon EC2 (Elastic Compute Cloud) [5]:</strong> AWS's flagship IaaS compute service providing resizable virtual servers ("instances") launched from Amazon Machine Images (AMIs) in minutes, with pay-per-second/hour billing, elastic IPs, security groups, and auto-scaling.</p>
    <p><strong>(b) Amazon S3 (Simple Storage Service) [6]:</strong> AWS's highly durable (99.999999999% — 11 nines) managed <strong>Object Storage</strong> service storing unlimited unstructured files ("objects") inside globally unique "buckets" accessed via HTTP/REST APIs, with versioning, lifecycle policies, and encryption.</p>
    <p><strong>EC2 vs. S3 Comparison [4]:</strong></p>
    <table><thead><tr><th>Feature</th><th>Amazon EC2</th><th>Amazon S3</th></tr></thead><tbody>
      <tr><td><strong>Primary Purpose</strong></td><td>Virtualized Compute (running OS &amp; apps).</td><td>Durable Object Storage (storing files/backups/media).</td></tr>
      <tr><td><strong>Basic Unit</strong></td><td>Virtual Machine Instance (launched from AMI).</td><td>Object (file + metadata) inside a Bucket.</td></tr>
      <tr><td><strong>Access Method</strong></td><td>SSH / RDP / Application ports.</td><td>HTTP / HTTPS REST APIs &amp; URLs.</td></tr>
      <tr><td><strong>Billing Metric</strong></td><td>Instance-hours (CPU/RAM size).</td><td>GB stored + API requests + data transfer.</td></tr>
    </tbody></table>`
  }
];
