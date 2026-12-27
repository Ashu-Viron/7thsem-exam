/* Individual Full-Length Solved PYQs: 2018 / 2018-19 (CS-704B) & 2017 */
window.CC_PYQ_2017_2019 = [
  // ==================== 2018 / 2018-19 (CS-704B) ====================
  {
    id: '2018-A1', year: '2018 / 2018-19', group: 'Group A', qno: 'Q1 (i–x)', marks: 10, unit: 'All Units', topic: 'MCQs (1 Mark Each)', type: 'MCQ', status: 'Solved',
    question: 'MCQs (2018 & CS-704B 2018-19): (i) What is private cloud? (ii) What is server virtualization? (iii) What does CAAS stand for? (iv) Essential concept related to Cloud? (v) Concept related to pooling and sharing of resources? (vi) VM technology owned by Oracle? (vii) Rackspace Cloud Service is an example of? (viii) Componentized nature of SaaS supports feature called? (ix) Provided by Identity as a Service? (x) Technology used to distribute service requests to resources?',
    answer: `<ol>
      <li><strong>(i) (b) A cloud architecture maintained within enterprise data center.</strong> <em>(Organizer Misprint Alert: Popular Publications printed ✓ on (c) "cultural elite" — ignore that typo!)</em></li>
      <li><strong>(ii) (c) Partitioning a normal server so that it behaves as if it's multiple servers.</strong></li>
      <li><strong>(iii) (b) Compliance as a Service.</strong> <em>(Organizer Misprint Alert: 2018 organizer ticked (d) None of these, whereas the official 2018-19 paper and syllabus confirm (b) Compliance as a Service.)</em></li>
      <li><strong>(iv) (c) Abstraction</strong> (or (d) All of the mentioned; Sosinsky cites Abstraction as the core cloud concept).</li>
      <li><strong>(v) (c) Virtualization.</strong></li>
      <li><strong>(vi) (b) VirtualBox.</strong></li>
      <li><strong>(vii) (a) IaaS</strong> (Rackspace Cloud Servers).</li>
      <li><strong>(viii) (c) Mashups.</strong></li>
      <li><strong>(ix) (d) All of the mentioned</strong> (Identity governance, Provisioning, Risk &amp; event monitoring).</li>
      <li><strong>(x) (c) Load balancing.</strong></li>
    </ol>`
  },
  {
    id: '2018-B2', year: '2018 / 2018-19', group: 'Group B', qno: 'Q2', marks: 5, unit: 'Unit 1', topic: 'Cloud Computing Advantages & Limitations', type: 'Short Answer', status: 'Solved',
    question: 'What is Cloud Computing? What are the advantages and limitations of cloud computing? [1+2+2]',
    answer: `<p><strong>Definition [1]:</strong> Per NIST SP 800-145, cloud computing is a model for enabling ubiquitous, convenient, on-demand network access to a shared pool of configurable computing resources (servers, storage, networks, apps) rapidly provisioned with minimal management effort.</p>
    <p><strong>Advantages [2]:</strong> (1) Converts heavy CapEx into pay-as-you-go OpEx; (2) Rapid elasticity &amp; automatic scaling; (3) Global multi-device accessibility; (4) High availability &amp; automated disaster recovery.</p>
    <p><strong>Limitations [2]:</strong> (1) Multi-tenancy security &amp; data privacy concerns; (2) Strict dependency on Internet bandwidth/uptime; (3) Risk of vendor lock-in; (4) Limited control over underlying physical infrastructure.</p>`
  },
  {
    id: '2018-B3', year: '2018 / 2018-19', group: 'Group B', qno: 'Q3', marks: 5, unit: 'Unit 2', topic: 'Hypervisor Types & IDaaS', type: 'Short Answer', status: 'Solved',
    question: 'What is Hypervisor? What are the types of Hypervisor? Write about identity as a service. [1+2+2]',
    answer: `<p><strong>Hypervisor [1]:</strong> Also called a Virtual Machine Monitor (VMM), it is a software/firmware layer that partitions one physical host into multiple isolated Virtual Machines (VMs), scheduling CPU, RAM, and I/O.</p>
    <p><strong>Types [2]:</strong> (1) <strong>Type 1 (Bare-Metal):</strong> Runs directly on physical server hardware without a Host OS — highest performance and security (VMware ESXi, Xen, Hyper-V, KVM). (2) <strong>Type 2 (Hosted):</strong> Runs as an application atop a Host OS — ideal for desktops/labs (VirtualBox, VMware Workstation).</p>
    <p><strong>Identity as a Service (IDaaS) [2]:</strong> Cloud-hosted Identity &amp; Access Management (IAM) providing Single Sign-On (SSO), Multi-Factor Authentication (MFA), automated user provisioning, identity governance, and risk/event monitoring (e.g., Okta, Microsoft Entra ID / Azure AD).</p>`
  },
  {
    id: '2018-B4', year: '2018 / 2018-19', group: 'Group B', qno: 'Q4', marks: 5, unit: 'Unit 2', topic: 'Virtualization & Load Balancing', type: 'Short Answer', status: 'Solved',
    question: 'What is Virtualization? Write about Load Balancing. [2+3]',
    answer: `<p><strong>Virtualization [2]:</strong> The abstraction of physical hardware (CPU, RAM, storage, network) through a software layer (hypervisor) so one physical machine acts as multiple isolated virtual machines, or multiple physical machines pool into one logical resource—enabling server consolidation and elasticity.</p>
    <p><strong>Load Balancing [3]:</strong> Distributes incoming client requests evenly across multiple healthy backend servers using algorithms like Round Robin, Least Connections, or IP Hash. It continuously runs health checks to bypass failed nodes, supports SSL offloading via ADCs (Application Delivery Controllers) and WAN optimization via ADNs, and ensures High Availability and horizontal scalability.</p>`
  },
  {
    id: '2018-B5', year: '2018 / 2018-19', group: 'Group B', qno: 'Q5', marks: 5, unit: 'Unit 1', topic: 'Private Cloud vs Public Cloud', type: 'Comparison', status: 'Solved',
    question: 'What are the difference between Private Cloud and Public Cloud? [5]',
    answer: `<table><thead><tr><th>Parameter</th><th>Public Cloud</th><th>Private Cloud</th></tr></thead><tbody>
      <tr><td><strong>Ownership</strong></td><td>Owned &amp; operated by third-party CSP (AWS, Azure, GCP).</td><td>Dedicated exclusively to one organization (VMware, OpenStack).</td></tr>
      <tr><td><strong>Tenancy</strong></td><td>Multi-tenant (shared physical infrastructure).</td><td>Single-tenant (isolated behind corporate firewall).</td></tr>
      <tr><td><strong>Cost Model</strong></td><td>Low upfront cost; OpEx pay-as-you-go billing.</td><td>High CapEx for hardware, cooling, and IT staff.</td></tr>
      <tr><td><strong>Security &amp; Control</strong></td><td>Shared responsibility; limited physical control.</td><td>Highest security, regulatory compliance, and customization.</td></tr>
      <tr><td><strong>Scalability</strong></td><td>Virtually unlimited global elasticity.</td><td>Constrained by local datacenter hardware capacity.</td></tr>
    </tbody></table>`
  },
  {
    id: '2018-B6', year: '2018 / 2018-19', group: 'Group B', qno: 'Q6', marks: 5, unit: 'Unit 1', topic: 'Vertical vs Horizontal Scalability', type: 'Comparison', status: 'Solved',
    question: 'What are the differences between Vertical Scalability and Horizontal Scalability? [5]',
    answer: `<table><thead><tr><th>Criteria</th><th>Vertical Scalability (Scale-Up)</th><th>Horizontal Scalability (Scale-Out)</th></tr></thead><tbody>
      <tr><td><strong>Mechanism</strong></td><td>Adds CPU, RAM, or disk to one existing server.</td><td>Adds more server/VM nodes behind a load balancer.</td></tr>
      <tr><td><strong>Downtime</strong></td><td>Usually requires brief reboot/resize downtime.</td><td>Zero downtime; nodes join/leave seamlessly.</td></tr>
      <tr><td><strong>Limit</strong></td><td>Bounded by single physical chassis hardware cap.</td><td>Virtually unlimited cloud elasticity.</td></tr>
      <tr><td><strong>Fault Tolerance</strong></td><td>Single Point of Failure (SPOF).</td><td>High resilience; surviving nodes absorb traffic.</td></tr>
      <tr><td><strong>Example</strong></td><td>Upgrading an RDBMS VM from 8 GB to 64 GB RAM.</td><td>Scaling web tier from 2 to 12 EC2 instances.</td></tr>
    </tbody></table>`
  },
  {
    id: '2018-C7', year: '2018 / 2018-19', group: 'Group C', qno: 'Q7 (a, b)', marks: 15, unit: 'Unit 2', topic: 'VMware vSphere Infrastructure Model & Advantages of Virtualization', type: 'Long Answer', status: 'Solved',
    question: '(a) Write about VMware’s vSphere Cloud Computing Infrastructure Model. [9] (b) What are the advantages of Virtualization? [6]',
    answer: `<p><strong>(a) VMware vSphere Infrastructure Model [9]:</strong> VMware vSphere is a complete enterprise cloud operating system built atop the <strong>ESXi Type 1 hypervisor</strong> and centrally orchestrated by <strong>vCenter Server</strong>. Its architecture has two core service layers:</p>
    <ul>
      <li><strong>Infrastructure Services:</strong> <em>vCompute</em> (aggregates physical host CPUs/RAM into pools), <em>vStorage / VMFS</em> (high-performance clustered file system for shared SAN arrays), and <em>vNetwork / DVS</em> (vNetwork Distributed Switch spanning multiple hosts).</li>
      <li><strong>Application Services:</strong> <em>vMotion</em> (zero-downtime live VM migration across hosts), <em>DRS (Distributed Resource Scheduler)</em> (automatic cluster load balancing), <em>High Availability (HA) &amp; Fault Tolerance (FT)</em> (automatic VM restart/lockstep failover), and <em>vSphere Machine Imaging</em> (VM templates &amp; OVF packaging).</li>
    </ul>
    <p><strong>(b) Advantages of Virtualization [6]:</strong> (1) Server consolidation boosting utilization from ~15% to 75–85%; (2) Major power, cooling, and rack-space savings; (3) Rapid VM cloning &amp; provisioning in minutes; (4) Hardware independence &amp; easy migration; (5) Snapshot-based disaster recovery; (6) Isolated sandboxes for safe testing and multi-tenancy.</p>`
  },
  {
    id: '2018-C8', year: '2018 / 2018-19', group: 'Group C', qno: 'Q8', marks: 15, unit: 'Unit 1', topic: 'IaaS, PaaS, SaaS with Schematic Diagram', type: 'Architecture / Diagram', status: 'Solved',
    question: 'What are the concepts about IaaS, PaaS and SaaS? Explain each with appropriate schematic diagram with example. [6+9]',
    answer: `<p>Cloud services follow the layered <strong>SPI Model</strong> (see schematic in <a href="unit-1.html#u1-service-models">Unit 1 Figure 1.3</a>):</p>
    <ol>
      <li><strong>IaaS (Infrastructure as a Service):</strong> Provides virtualized servers, storage, and networks on demand. Customer controls OS, middleware, runtime, apps, and data. <em>Examples:</em> Amazon EC2, S3, Rackspace, Google Compute Engine.</li>
      <li><strong>PaaS (Platform as a Service):</strong> Provides managed OS, runtime, databases, and developer frameworks. Customer manages only custom app code and data. <em>Examples:</em> Google App Engine, Force.com, Heroku, Windows Azure.</li>
      <li><strong>SaaS (Software as a Service):</strong> Provides complete, browser-accessible multi-tenant software. Provider manages the entire stack. <em>Examples:</em> Gmail, Salesforce.com, Microsoft Office 365, Google Docs.</li>
    </ol>`
  },
  {
    id: '2018-C9', year: '2018 / 2018-19', group: 'Group C', qno: 'Q9 (a, b)', marks: 15, unit: 'Unit 3', topic: 'Cloud Lifecycle & NIST Model', type: 'Long Answer', status: 'Solved',
    question: '(a) What is Life Cycle of Cloud Computing? Explain. [7] (b) Write about NIST Model. [8]',
    answer: `<p><strong>(a) Six Stages of Cloud Service Lifecycle [7]:</strong> (1) Define service blueprint in a template; (2) Establish client contracts &amp; SLA; (3) Deploy &amp; provision runtime instances; (4) Define/modify operating attributes &amp; scaling rules; (5) Manage instances, monitor, patch, backup &amp; bill; (6) Retire service (migrate/archive data, wipe media, renew/close contract). (See <a href="unit-3.html#u3-lifecycle">Unit 3 Figure 3.1</a>).</p>
    <p><strong>(b) NIST Cloud Computing Model (SP 800-145) [8]:</strong> Structured as <strong>5 Essential Characteristics</strong> (On-demand self-service, Broad network access, Resource pooling, Rapid elasticity, Measured service) + <strong>3 Service Models</strong> (IaaS, PaaS, SaaS) + <strong>4 Deployment Models</strong> (Public, Private, Community, Hybrid). (See <a href="unit-1.html#u1-nist">Unit 1 Figure 1.1</a>).</p>`
  },
  {
    id: '2018-C10', year: '2018 / 2018-19', group: 'Group C', qno: 'Q10', marks: 15, unit: 'Unit 2', topic: 'Eucalyptus Architecture (Walrus, SC, VMware Broker)', type: 'Architecture / Diagram', status: 'Solved',
    question: 'What is Eucalyptus? Explain the Eucalyptus architecture with diagram. Write about Walrus, Storage Controller, VMware Broker. [2+8+5]',
    answer: `<p><strong>Eucalyptus [2]:</strong> (<em>Elastic Utility Computing Architecture for Linking Your Programs To Useful Systems</em>) is an open-source IaaS framework for building AWS-compatible Private and Hybrid clouds supporting EC2/S3 APIs.</p>
    <p><strong>3-Level Architecture [8]</strong> (see diagram in <a href="unit-2.html#u2-aws-eucalyptus">Unit 2 Figure 2.5</a>):</p>
    <ol>
      <li><strong>Cloud Level:</strong> <em>Cloud Controller (CLC)</em> handles user APIs, authentication, high-level scheduling, and SLA/billing; <em>Walrus</em> provides object storage.</li>
      <li><strong>Cluster Level:</strong> <em>Cluster Controller (CC)</em> schedules VMs across physical nodes and manages virtual cluster networking; <em>Storage Controller (SC)</em> provides block storage; <em>VMware Broker</em> connects ESXi clusters.</li>
      <li><strong>Node Level:</strong> <em>Node Controller (NC)</em> runs on each physical host and controls the KVM/Xen hypervisor to launch/terminate VMs.</li>
    </ol>
    <p><strong>Key Components [5]:</strong> <strong>Walrus</strong> = S3-compatible object storage for VM images (EMIs) &amp; buckets; <strong>Storage Controller (SC)</strong> = EBS-compatible persistent block volumes attachable to VMs; <strong>VMware Broker</strong> = optional cluster-level bridge translating Eucalyptus API calls to VMware ESXi/vCenter.</p>`
  },
  {
    id: '2018-C11', year: '2018 / 2018-19', group: 'Group C', qno: 'Q11 (a–e)', marks: 15, unit: 'Unit 2', topic: 'Short Notes: EC2, Azure, AWS, P2V/D2C, VM', type: 'Short Notes', status: 'Solved',
    question: 'Write short notes (any three, 5×3=15): (a) EC2 (b) Windows Azure Service (c) Amazon AWS (d) P2V, D2C (e) Virtual Machine.',
    answer: `<ul>
      <li><strong>(a) Amazon EC2:</strong> Elastic Compute Cloud (IaaS) providing scalable virtual servers from AMIs with pay-per-use pricing, elastic IPs, security groups, and auto-scaling.</li>
      <li><strong>(b) Windows Azure Service:</strong> Microsoft's cloud platform combining Compute (Web/Worker/VM roles), Storage (Blobs/Tables/Queues), Fabric Controller, SQL Azure (TDS), AppFabric (Service Bus &amp; ACS), and CDN.</li>
      <li><strong>(c) Amazon AWS:</strong> Leading public cloud ecosystem offering EC2, S3, EBS, VPC, RDS, DynamoDB, SQS, CloudFront, IAM, and CloudWatch.</li>
      <li><strong>(d) P2V &amp; D2C:</strong> <em>P2V (Physical-to-Virtual)</em> converts a physical server into a VM; <em>D2C (Datacenter-to-Cloud)</em> migrates workloads from an on-premises datacenter into a public cloud.</li>
      <li><strong>(e) Virtual Machine (VM):</strong> Software-emulated computer executing a complete guest OS and apps atop a hypervisor, encapsulated in portable disk/config files.</li>
    </ul>`
  },

  // ==================== 2017 ====================
  {
    id: '2017-A1', year: '2017', group: 'Group A', qno: 'Q1 (i–xii)', marks: 10, unit: 'All Units', topic: 'MCQs (1 Mark Each)', type: 'MCQ', status: 'Solved',
    question: 'MCQs (2017): (i) What can cloud computing replace? (ii) Number one concern about cloud at present? (iii) Company not yet a leader in cloud? (iv) Not a cloud pricing model? (v) Not a major type of cloud usage? (vi) Not a major cloud service? (vii) Company should consider before implementing cloud? (viii) Widely used services built on cloud? (ix) Vital technique for cloud centers? (x) Not considered PaaS? (xi) An internal cloud is? (xii) Correct CSP + service combination?',
    answer: `<ol>
      <li><strong>(i) d) All of these</strong> (Corporate datacenters, expensive hardware, costly software upgrades).</li>
      <li><strong>(ii) b) Security concerns.</strong></li>
      <li><strong>(iii) c) Blackboard.</strong></li>
      <li><strong>(iv) d) Ladder.</strong></li>
      <li><strong>(v) a) Hardware as a Service</strong> (Standard major 3 are IaaS, PaaS, SaaS).</li>
      <li><strong>(vi) b) IBM Deep Blue.</strong></li>
      <li><strong>(vii) d) All of these</strong> (User satisfaction, cost reduction, info sensitivity).</li>
      <li><strong>(viii) e) All of these</strong> (Twitter, Skype, Gmail, YouTube).</li>
      <li><strong>(ix) a) Virtualization.</strong></li>
      <li><strong>(x) c) Amazon EC2</strong> (IaaS, not PaaS! <em>Note: Organizer printed ✓ on (d) IBM Smart Cloud.</em>)</li>
      <li><strong>(xi) c) A cloud that sits behind a corporate firewall.</strong></li>
      <li><strong>(xii) a) Amazon and EC2.</strong></li>
    </ol>`
  },
  {
    id: '2017-B2', year: '2017', group: 'Group B', qno: 'Q2', marks: 5, unit: 'Unit 1', topic: 'Service Models & Business Benefits', type: 'Short Answer', status: 'Solved',
    question: 'Explain the different Cloud Service Models used with examples of products using these service models. Discuss the business benefits involved in cloud architecture. [5]',
    answer: `<p><strong>Service Models:</strong> IaaS (Amazon EC2, Rackspace), PaaS (Google App Engine, Force.com, Windows Azure), and SaaS (Gmail, Salesforce.com, Office 365).</p>
    <p><strong>Business Benefits:</strong> (1) Lower Total Cost of Ownership (CapEx → OpEx); (2) Faster time-to-market for new digital products; (3) Elastic capacity during seasonal demand spikes; (4) Global workforce collaboration; (5) Automatic disaster recovery and business continuity.</p>`
  },
  {
    id: '2017-B3', year: '2017', group: 'Group B', qno: 'Q3', marks: 5, unit: 'Unit 1', topic: 'Jericho Forum Cloud Cube Model', type: 'Architecture / Diagram', status: 'Solved',
    question: 'Discuss in detail with diagram(s) the Cloud Cube model. [5]',
    answer: `<p>The <strong>Jericho Forum Cloud Cube Model</strong> evaluates cloud security and collaboration across <strong>4 dimensions</strong> (see diagram in <a href="unit-1.html#u1-nist">Unit 1 Figure 1.2</a>):</p>
    <ol>
      <li><strong>Internal (I) vs. External (E):</strong> Physical location of data (inside vs. outside corporate boundary).</li>
      <li><strong>Proprietary (P) vs. Open (O):</strong> Technology ownership (vendor-locked vs. open interoperable standards).</li>
      <li><strong>Perimeterised (Per) vs. De-perimeterised (D-p):</strong> Traditional firewall perimeter vs. data-centric encryption/identity security.</li>
      <li><strong>Insourced vs. Outsourced (4th Dimension):</strong> Operated by internal IT staff vs. third-party service provider.</li>
    </ol>`
  },
  {
    id: '2017-B4', year: '2017', group: 'Group B', qno: 'Q4', marks: 5, unit: 'Unit 1', topic: 'IaaS Resources & Datacenter Migration', type: 'Short Answer', status: 'Solved',
    question: 'For Infrastructure as a Service also known as IaaS, mention the resources that are provided by it. Explain the various reasons which are causing more and more data centers to migrate to the cloud. [5]',
    answer: `<p><strong>IaaS Resources:</strong> Virtualized compute instances (vCPUs, RAM), persistent block/object storage, virtual networks (VPCs, VLANs, subnets), load balancers, firewalls, and elastic IP addresses.</p>
    <p><strong>Why Datacenters Migrate to Cloud:</strong> (1) Eliminating 3–5 year hardware refresh CapEx; (2) Cutting electricity, cooling, and real-estate costs; (3) Overcoming ~15% average server utilization; (4) Instant global scaling; (5) Built-in multi-region disaster recovery and compliance certifications.</p>`
  },
  {
    id: '2017-B5', year: '2017', group: 'Group B', qno: 'Q5', marks: 5, unit: 'Unit 2', topic: 'Hypervisor Types & Baseline Functions', type: 'Short Answer', status: 'Solved',
    question: 'Define Hypervisor in cloud computing and their types. Discuss Hypervisor Baseline functions. [5]',
    answer: `<p>A <strong>Hypervisor (VMM)</strong> creates and manages isolated virtual machines on physical hardware. <strong>Types:</strong> Type 1 Bare-Metal (ESXi, Hyper-V, Xen, KVM) and Type 2 Hosted (VirtualBox, VMware Workstation).</p>
    <p><strong>Hypervisor Baseline Functions:</strong> (1) <em>CPU Scheduling</em> across vCPUs; (2) <em>Memory Management &amp; Isolation</em> (preventing cross-VM leaks); (3) <em>Virtual I/O Device Emulation</em> (vNICs, virtual disks); (4) <em>VM Lifecycle Control</em> (boot, pause, snapshot, live migration); (5) <em>Security &amp; Fault Containment</em> so one VM crash never halts other VMs.</p>`
  },
  {
    id: '2017-C6', year: '2017', group: 'Group C', qno: 'Q6', marks: 15, unit: 'Unit 1', topic: 'NIST Reference Model (5-3-4)', type: 'Long Answer', status: 'Solved',
    question: 'What are the essential characteristics of the different service models and the various deployment models as per the NIST Reference Model of Cloud Computing? Describe with suitable examples. [15]',
    answer: `<p>Explain all three pillars of <strong>NIST SP 800-145</strong> with <a href="unit-1.html#u1-nist">Figure 1.1</a>:</p>
    <ul>
      <li><strong>5 Essential Characteristics:</strong> On-demand self-service, Broad network access, Resource pooling, Rapid elasticity, Measured service.</li>
      <li><strong>3 Service Models:</strong> IaaS (EC2/S3), PaaS (GAE/Force.com), SaaS (Gmail/Salesforce.com).</li>
      <li><strong>4 Deployment Models:</strong> Public (AWS), Private (OpenStack/vSphere), Community (GovCloud/MeghRaj), Hybrid (Private + Public bursting).</li>
    </ul>`
  },
  {
    id: '2017-C7', year: '2017', group: 'Group C', qno: 'Q7', marks: 15, unit: 'Unit 1', topic: 'Comparison of 3 Cloud Service Models', type: 'Comparison', status: 'Solved',
    question: 'Compare the three service models of Cloud Computing, using suitable examples and explanations. [15]',
    answer: `<p>Provide a structured comparison across 8 dimensions: Definition, Provided Resources, Customer Responsibilities, Provider Responsibilities, CSA Security Boundary, Customization Level, Target Audience, and Real-World Examples (see full table in <a href="comparison.html">Comparison Tables #1</a> and <a href="unit-1.html#u1-service-models">Unit 1.4</a>).</p>`
  },
  {
    id: '2017-C8', year: '2017', group: 'Group C', qno: 'Q8', marks: 15, unit: 'Unit 1', topic: 'SaaS Characteristics & Open SaaS using XML/SOA', type: 'Long Answer', status: 'Solved',
    question: 'What is Software-as-a-Service (SaaS) and what are the main characteristics of a SaaS solution? Describe through a schematic diagram and necessary explanations how XML and SOA are used to implement an Open SaaS environment. [15]',
    answer: `<p><strong>SaaS &amp; Main Characteristics:</strong> Browser-delivered cloud software featuring (1) Multi-tenancy, (2) Ubiquitous thin-client access, (3) Subscription/pay-per-use pricing, (4) Centralized zero-downtime upgrades, and (5) API-driven mashups.</p>
    <p><strong>Open SaaS via XML &amp; SOA:</strong> Open SaaS avoids proprietary lock-in by building modular services using open-source code and <strong>Service-Oriented Architecture (SOA)</strong>. Each SaaS module (Auth, Billing, CRM, Analytics) publishes a <strong>WSDL</strong> contract and exchanges platform-neutral <strong>XML/SOAP</strong> (or JSON/REST) messages over HTTP/HTTPS—allowing external clients and enterprise ERPs to compose and integrate services seamlessly.</p>`
  },
  {
    id: '2017-C9', year: '2017', group: 'Group C', qno: 'Q9', marks: 15, unit: 'Unit 1', topic: 'IDaaS Core Functions & Auth/AuthZ Flow', type: 'Long Answer', status: 'Solved',
    question: 'What is Identity-as-a-Service (IDaaS), and what are its core functions? Describe how user identity is authenticated and resource authorization is enforced in a typical IDaaS scenario. [15]',
    answer: `<p><strong>IDaaS:</strong> Third-party cloud IAM service managing digital identities across cloud and on-premises apps.</p>
    <p><strong>Core Functions:</strong> Single Sign-On (SSO), Multi-Factor Authentication (MFA), Automated User Provisioning/De-provisioning, Directory Services, Identity Governance, and Risk/Event Monitoring.</p>
    <p><strong>Authentication &amp; Authorization Flow</strong> (see <a href="unit-3.html#u3-identity">Unit 3 Figure 3.3</a>): (1) User requests a Cloud App (Service Provider); (2) App redirects user to the IDaaS Identity Provider (IdP); (3) IdP verifies credentials + MFA (Authentication); (4) IdP evaluates RBAC/group policies and issues a cryptographically signed <strong>SAML 2.0 / OAuth / OIDC token</strong> containing user role claims; (5) Cloud App validates the token signature and enforces fine-grained resource Authorization.</p>`
  },
  {
    id: '2017-C10', year: '2017', group: 'Group C', qno: 'Q10', marks: 15, unit: 'Unit 2', topic: 'Short Notes: Amazon EC2, Google API, SQL Azure', type: 'Short Notes', status: 'Solved',
    question: 'Write short notes on the following: (a) Amazon EC2 (b) Google API (c) SQL Azure. [5×3=15]',
    answer: `<ul>
      <li><strong>(a) Amazon EC2:</strong> AWS IaaS virtual compute servers launched from AMIs with elastic scaling, root control, EBS storage, VPC networking, and pay-per-use billing.</li>
      <li><strong>(b) Google APIs:</strong> Standardized REST/JSON/JavaScript interfaces exposing Google's cloud capabilities (Maps, Search, YouTube, Analytics, Translate, AJAX, AdSense) for embedding into third-party web and mobile applications.</li>
      <li><strong>(c) SQL Azure:</strong> Microsoft's cloud-hosted Relational Database Management System (RDBMS) built on SQL Server, offering automatic high availability, multi-replica durability, T-SQL support, and network access via the <strong>TDS (Tabular Data Stream)</strong> protocol.</li>
    </ul>`
  },
  {
    id: '2017-C11', year: '2017', group: 'Group C', qno: 'Q11', marks: 15, unit: 'Unit 2', topic: 'Virtualization Prominence, Components & Characteristics', type: 'Long Answer', status: 'Solved',
    question: 'What is virtualization and why has it gained prominence in the context of Cloud Computing? What are the major components and the characteristics of a virtualized environment? Explain with suitable examples. [15]',
    answer: `<p><strong>Why Virtualization Is Prominent in Cloud:</strong> It enables hardware consolidation (raising CPU utilization from 15% to 80%), multi-tenant resource pooling, rapid elasticity (spinning up VMs in seconds), live migration (vMotion), and disaster recovery.</p>
    <p><strong>Major Components:</strong> (1) Physical Host Hardware, (2) Hypervisor / VMM (ESXi, KVM, Xen), (3) Virtual Machines (vCPU, vRAM, virtual disks <code>.vmdk</code>, vNICs), (4) Guest Operating Systems &amp; Applications, and (5) Management Console (e.g., vCenter).</p>
    <p><strong>4 Core Characteristics:</strong> (1) <em>Partitioning</em> (running multiple OSes on one server), (2) <em>Isolation</em> (fault &amp; security boundaries between VMs), (3) <em>Encapsulation</em> (entire VM stored as portable files), and (4) <em>Hardware Independence</em> (running the same VM image on any x86 server).</p>`
  }
];
