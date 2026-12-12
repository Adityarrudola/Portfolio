import React from "react";

export default function Resume() {
  return (
    <article className="resume active">
      {/* Header */}
      <header>
        <h2 className="h2 article-title">Resume</h2>
      </header>

      {/* Education & Certifications */}
      <section className="timeline">
        <div className="title-wrapper">
          <div className="icon-box">
            <ion-icon name="book-outline"></ion-icon>
          </div>
          <h3 className="h3">Education & Certifications</h3>
        </div>

        <ol className="timeline-list">
          <li className="timeline-item">
            <h4 className="h4 timeline-item-title">
              Jaypee Institute of Information Technology
            </h4>
            <p className="timeline-text">Masters in Computer Application</p>
            <span>Aug 2024 — Aug 2026</span>
            <p className="timeline-text">Noida, UP, India</p>
          </li>

          <li className="timeline-item">
            <h4 className="h4 timeline-item-title">
              Institute of Innovation in Technology and Management
            </h4>
            <p className="timeline-text">Bachelors in Computer Application</p>
            <span>Aug 2021 — Aug 2024</span>
            <p className="timeline-text">Janakpuri, Delhi</p>
          </li>

          <li className="timeline-item">
            <h4 className="h4 timeline-item-title">
              DAV Public School
            </h4>
            <span>Passed Out - 2021</span>
            <p className="timeline-text">Dayanand Vihar, Delhi</p>
          </li>

          <li className="timeline-item">
            <h4 className="h4 timeline-item-title">Certifications</h4>
            <p className="timeline-text">
              • AWS Certified Solutions Architect Associate
              <br />
              • The Ultimate DevOps Bootcamp
              <br />
              • Data Visualisation Using Power BI
              <br />
              • Beginner to Advanced C,C++
            </p>
          </li>

        </ol>
      </section>

      {/* Experience */}
      <section className="timeline">
        <div className="title-wrapper">
          <div className="icon-box">
            <ion-icon name="briefcase-outline"></ion-icon>
          </div>
          <h3 className="h3">Experience</h3>
        </div>

        <ol className="timeline-list">

          {/* Quokka Labs */}

          <li className="timeline-item">
            <h4 className="h4 timeline-item-title">DevOps Engineer</h4>
            <p className="timeline-text">Quokka Labs · Noida (Hybrid)</p>
            <span>Jan 2026 — Present</span>

            <p className="timeline-text" style={{ marginTop: "10px" }}>
              <strong>LangProtect (in-house product)</strong>
              <br />
              • Consolidated services split across AWS Mumbai and Singapore into
              ap-southeast-1, cutting backend API response time from ~4,000 ms to
              120–150 ms.
              <br />
              • Moved containerized workloads from EC2 to ECS Fargate (CodeBuild,
              ECR, Secrets Manager) and migrated RDS cross-region by promoting a
              read replica.
              <br />
              • Cut monthly cloud cost by 60% (INR 1.2 lakh to INR 48K) by moving a
              steady, compute-heavy Fargate service to an on-prem server.
              <br />
              • Built AMI release pipelines with HashiCorp Packer, baking the Python
              app into versioned AMIs with PyArmor obfuscation.
              <br />
              • Designed a Terraform stack, shipped with each AMI release, that
              provisions the full infrastructure in customers' own cloud accounts.
            </p>

            <p className="timeline-text" style={{ marginTop: "10px" }}>
              <strong>Amy (client project, GCP)</strong>
              <br />
              • Built the platform from 18 reusable Terraform modules: Cloud Run
              behind a global load balancer with Cloud Armor, Cloud SQL,
              Memorystore, KMS, Secret Manager, Cloud Storage and per-service IAM.
              <br />
              • Set up a standby region and disaster recovery for production.
              <br />
              • Promoted Docker images by digest from dev to staging to prod.
              <br />
              • Secured Terraform delivery with Cloud Build PR checks (TFLint,
              Trivy, Conftest), manual apply approval and daily drift detection
              with Pub/Sub alerts.
            </p>

            <p className="timeline-text" style={{ marginTop: "10px" }}>
              <strong>Other client work</strong>
              <br />
              • Audited a client's AWS account and removed idle resources, cutting
              the monthly bill by ~35% ($1,500 to $980).
            </p>
          </li>


          {/* Seldom Labs */}

          <li className="timeline-item">
            <h4 className="h4 timeline-item-title">Cloud Engineer</h4>
            <p className="timeline-text">Seldom Labs · Remote</p>
            <span>Feb 2025 — Dec 2025</span>

            <p className="timeline-text" style={{ marginTop: "10px" }}>
              • Wrote reusable Terraform modules for AWS environments (VPCs,
              subnets, security groups, API Gateway and Lambda), hosting apps on
              EC2 and Lambda with S3, Route 53 and IAM.
              <br />
              • Built GitHub Actions pipelines that build Docker images and deploy
              them automatically on every merge, removing manual deployments.
            </p>
          </li>


          {/* Entab */}

          <li className="timeline-item">
            <h4 className="h4 timeline-item-title">
              Software Development Intern
            </h4>
            <p className="timeline-text">Entab Infotech</p>
            <span>Aug 2023 — Oct 2023</span>

            <p className="timeline-text" style={{ marginTop: "10px" }}>
              • Developed application modules using ASP.NET Core, C#, and MS-SQL
              for enterprise education management systems.
              <br />
              • Built responsive interfaces using ASP.NET Web Forms and JavaScript
              with both client-side and server-side validation.
              <br />
              • Implemented secure CRUD operations and stored procedures for
              efficient database interactions.
            </p>
          </li>

        </ol>
      </section>

    </article>
  );
}
