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
          I'm a DevOps Engineer who builds cloud infrastructure on AWS and GCP
          that is secure, reproducible and cheaper to run. I hold a Master's in
          Computer Applications from Jaypee Institute of Information Technology.
        </p>

        <p>
          In my current role, I brought a service split across two AWS regions
          into one, cutting API response times from about 4 seconds to under
          150 ms. I moved container workloads to ECS Fargate and have cut cloud
          bills by 35–60% across products and clients. I also built a GCP
          platform from 18 reusable Terraform modules, with a standby region
          for disaster recovery and policy checks on every infrastructure
          change.
        </p>

        <p>
          In my own projects, I go deeper into platform engineering. I've built
          a microservices platform on Kubernetes with Istio mTLS and GitOps
          delivery through Argo CD, and a self-hosted AIOps platform that
          detects anomalies in Prometheus and Loki data with machine learning
          and opens incidents automatically. I've also built a zero-trust file
          vault on AWS with short-lived credentials and KMS encryption, and
          CI/CD pipelines on Jenkins and GitHub Actions that deploy to AWS EKS
          and Azure.
        </p>

        <p>
          Across all of it, I design for reliability, cost and security from
          the start rather than bolting them on later.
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
          <div><span className="k">Role</span>: DevOps Engineer</div>
          <div><span className="k">Cloud</span>: AWS, GCP</div>
          <div><span className="k">IaC</span>: Terraform, HashiCorp Packer</div>
          <div><span className="k">CI/CD</span>: GitHub Actions, Jenkins, Cloud Build, Argo CD</div>
          <div><span className="k">Containers</span>: Docker, Kubernetes, Helm, Istio</div>
          <div><span className="k">Security</span>: Trivy, TFLint, Conftest (OPA)</div>
          <div><span className="k">Observability</span>: Prometheus, Grafana</div>
          <div><span className="k">Shell</span>: Linux, NGINX, Git, Python, Node.js, PostgreSQL</div>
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
                Cloud-native systems on AWS (ECS Fargate, EC2, RDS, Lambda,
                S3, Route 53) and GCP (Cloud Run, Cloud SQL, Cloud Armor), with
                multi-region disaster recovery and a constant eye on cost.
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
                Linux servers and NGINX, plus VPC design: subnets, routing,
                DNS, security groups, firewalls and load balancers.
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
                Small, secure Docker images built in multiple stages, scanned
                with Trivy and promoted by digest, so the image tested in
                staging is exactly the one that ships.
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
                Kubernetes workloads packaged with Helm, secured with Istio
                mTLS, backed by StatefulSet databases and delivered through
                Argo CD GitOps.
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
                Reusable Terraform modules and Packer AMI pipelines, with
                TFLint, Trivy and Conftest checks on every pull request,
                approved applies and daily drift detection.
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
                Pipelines in GitHub Actions, Jenkins and Cloud Build that
                build, scan and deploy on every merge, with approval gates and
                no secrets in code.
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
                Prometheus, Grafana, Kiali and Alertmanager, with Slack alerts
                on CPU, memory, restarts and failures, plus ML-based anomaly
                detection in my AIOps project.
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
              <h4 className="h4 service-item-title">Cloud Security</h4>
              <p className="service-item-text">
                Least-privilege IAM, KMS encryption, managed secrets,
                short-lived STS credentials, Cloud Armor and CloudTrail
                auditing, built on zero-trust principles.
              </p>
            </div>
          </li>

        </ul>

      </section>

    </article>
  );
}