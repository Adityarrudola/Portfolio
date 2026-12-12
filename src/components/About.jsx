import React from "react";
import Prompt from "./Prompt";

export default function About() {
  return (
    <article className="about active">

      {/* Header */}
      <header>
        <Prompt cmd="whoami" />
        <h2 className="h2 article-title">About me</h2>
      </header>

      {/* About text */}
      <section className="about-text">

        <p>
          I am a DevOps Engineer at Quokka Labs, and I am finishing a Master's in
          Computer Applications at Jaypee Institute of Information Technology. I
          build cloud infrastructure on AWS and GCP that is secure, reproducible
          and cheaper to run.
        </p>

        <p>
          At work I have consolidated a multi-region AWS setup, which cut API
          latency from about 4 s to under 150 ms. I have also moved workloads to
          ECS Fargate and reduced cloud bills by 35–60%. I built a GCP platform
          from 18 reusable Terraform modules, with disaster recovery,
          digest-based image promotion and policy-checked Terraform delivery.
        </p>

        <p>
          Outside work I build Kubernetes platforms with Istio, Argo CD GitOps
          and Prometheus/Grafana observability. I also build zero-trust systems
          on AWS. I care about reliability, cost and security being designed in
          from the start.
        </p>

      </section>


      {/* neofetch */}
      <Prompt cmd="neofetch" cursor />
      <div className="neofetch">
        <pre>{`      .--.
     |o_o |
     |:_/ |
    //   \\ \\
   (|     | )
  /'\\_   _/\\'\\
  \\___)=(___/`}</pre>
        <div>
          <div className="head">aditya@devops</div>
          <div className="rule">-------------</div>
          <div><span className="k">Role</span>: DevOps Engineer @ Quokka Labs</div>
          <div><span className="k">Cloud</span>: AWS, GCP, Azure</div>
          <div><span className="k">IaC</span>: Terraform, Packer, Ansible</div>
          <div><span className="k">CI/CD</span>: GitHub Actions, Jenkins, Cloud Build, Argo CD</div>
          <div><span className="k">Containers</span>: Docker, Kubernetes, Helm, Istio</div>
          <div><span className="k">Security</span>: Trivy, TFLint, Conftest (OPA)</div>
          <div><span className="k">Observability</span>: Prometheus, Grafana, Loki</div>
          <div><span className="k">Shell</span>: Linux, NGINX, Python, Node.js</div>
        </div>
      </div>

      {/* Core Expertise */}
      <section className="service">

        <h3 className="h3 service-title">Core Expertise & Technologies</h3>

        <ul className="service-list">


          {/* Cloud Architecture */}

          <li className="service-item">
            <div className="service-icon-box">
              <img
                src="/images/icon-dev.svg"
                alt="cloud architecture icon"
                width="40"
              />
            </div>

            <div className="service-content-box">
              <h4 className="h4 service-item-title">Cloud Architecture</h4>
              <p className="service-item-text">
                Designing cloud-native architectures on AWS (ECS Fargate,
                EC2, RDS, Lambda, S3, IAM, KMS, Route 53) and GCP (Cloud Run,
                Cloud SQL, Cloud Armor, global load balancing), plus Azure,
                with multi-region disaster recovery and cost optimization.
              </p>
            </div>
          </li>


          {/* Linux & Networking */}

          <li className="service-item">
            <div className="service-icon-box">
              <img
                src="/images/icon-dev.svg"
                alt="linux networking icon"
                width="40"
              />
            </div>

            <div className="service-content-box">
              <h4 className="h4 service-item-title">Linux & Networking</h4>
              <p className="service-item-text">
                Working with Linux servers, SSH authentication,
                system services, package management, and networking
                fundamentals including DNS, ports, public/private
                IPs, and cloud firewall configurations.
              </p>
            </div>
          </li>


          {/* Containerization */}

          <li className="service-item">
            <div className="service-icon-box">
              <img
                src="/images/icon-design.svg"
                alt="docker icon"
                width="40"
              />
            </div>

            <div className="service-content-box">
              <h4 className="h4 service-item-title">Containerization</h4>
              <p className="service-item-text">
                Packaging applications using Docker including image
                creation, multi-stage builds, container networking,
                container lifecycle management, and container log
                inspection.
              </p>
            </div>
          </li>


          {/* Kubernetes */}

          <li className="service-item">
            <div className="service-icon-box">
              <img
                src="/images/icon-design.svg"
                alt="kubernetes icon"
                width="40"
              />
            </div>

            <div className="service-content-box">
              <h4 className="h4 service-item-title">Kubernetes Orchestration</h4>
              <p className="service-item-text">
                Managing container workloads using Kubernetes and Istio including
                mTLS, deployments, services, autoscaling, namespaces,
                networking, Helm charts, and GitOps-driven delivery.
              </p>
            </div>
          </li>


          {/* Infrastructure as Code */}

          <li className="service-item">
            <div className="service-icon-box">
              <img
                src="/images/icon-design.svg"
                alt="terraform icon"
                width="40"
              />
            </div>

            <div className="service-content-box">
              <h4 className="h4 service-item-title">Infrastructure as Code</h4>
              <p className="service-item-text">
                Reusable Terraform modules, HashiCorp Packer AMI pipelines
                and Ansible, with PR checks (TFLint, Trivy, Conftest/OPA),
                gated applies and daily drift detection.
              </p>
            </div>
          </li>


          {/* CI/CD */}

          <li className="service-item">
            <div className="service-icon-box">
              <img
                src="/images/icon-dev.svg"
                alt="cicd icon"
                width="40"
              />
            </div>

            <div className="service-content-box">
              <h4 className="h4 service-item-title">CI/CD Automation</h4>
              <p className="service-item-text">
                Designing automated pipelines using Jenkins and GitHub
                Actions for build automation, container image versioning,
                secure secrets management, approval gates, and
                automated deployment workflows.
              </p>
            </div>
          </li>


          {/* Monitoring */}

          <li className="service-item">
            <div className="service-icon-box">
              <img
                src="/images/icon-dev.svg"
                alt="monitoring icon"
                width="40"
              />
            </div>

            <div className="service-content-box">
              <h4 className="h4 service-item-title">Monitoring & Observability</h4>
              <p className="service-item-text">
                Implementing observability using Prometheus, Grafana,
                Loki, Kiali and Alertmanager, along with Azure Monitor
                and Application Insights to track metrics, analyze logs,
                detect anomalies, and enable proactive alerting.
              </p>
            </div>
          </li>


          {/* Backend Security */}

          <li className="service-item">
            <div className="service-icon-box">
              <img
                src="/images/icon-design.svg"
                alt="backend security icon"
                width="40"
              />
            </div>

            <div className="service-content-box">
              <h4 className="h4 service-item-title">Backend & Cloud Security</h4>
              <p className="service-item-text">
                Developing secure backend services using Node.js and
                Express while implementing IAM policies, encryption,
                authentication mechanisms, secrets management,
                and secure data handling for cloud-native applications.
              </p>
            </div>
          </li>

        </ul>

      </section>

    </article>
  );
}