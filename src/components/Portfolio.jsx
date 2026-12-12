import React from "react";
import Prompt from "./Prompt";

const projects = [

  {
    title: "AIOps Observability Platform",
    image: "/project-logo/aiops.png",
    summary: "Self-hosted AIOps platform that uses machine learning to detect anomalies in Prometheus and Loki data, find root causes and open incidents automatically, with a chaos lab for testing.",
    tech: ["aiops", "prometheus", "loki", "grafana", "machine-learning", "chaos-engineering"],
    github: "https://github.com/Adityarrudola/aiops-observability-platform",
  },

  {
    title: "Microservices Platform on Kubernetes",
    image: "/project-logo/k8s-istio.png",
    summary: "Four FastAPI services on Kubernetes, each with its own PostgreSQL database, secured with Istio mTLS and deployed through Jenkins, Helm and Argo CD.",
    tech: ["kubernetes", "istio", "argocd", "helm", "jenkins", "fastapi", "prometheus", "grafana"],
    github: "https://github.com/Adityarrudola/microservices-platform-k8s-istio-argocd-helm",
  },

  {
    title: "Jenkins CI/CD with Docker-in-Docker",
    image: "/project-logo/jenkins-dind.png",
    fit: "contain",
    summary: "Jenkins running in Docker-in-Docker builds each change in isolation, pushes the image to Azure Container Registry and deploys it to Azure Container Instances.",
    tech: ["jenkins", "docker", "dind", "azure", "acr", "aci", "react"],
    github: "https://github.com/Adityarrudola/reactapp-jenkins-cicd",
  },

  {
    title: "3-Tier NotesVault on Kubernetes",
    image: "/project-logo/notesvault.png",
    summary: "Three-tier notes app on Kubernetes with ingress routing, service-to-service communication and persistent MongoDB storage.",
    tech: ["kubernetes", "docker", "ingress", "mongodb", "3-tier"],
    github: "https://github.com/Adityarrudola/3tier-k8s-notesvault",
  },

  {
    title: "Azure Hub-Spoke DevOps Infrastructure",
    summary: "Hub-and-spoke network on Azure provisioned with Terraform and configured with Ansible, with Jenkins deploying the Dockerized microservices.",
    tech: ["terraform", "azure", "jenkins", "ansible", "docker", "nginx", "microservices", "iac"],
    github: "https://github.com/Adityarrudola/ansible-terraform-hubspoke",
    image: "/project-logo/hubspoke.png",
  },

  {
    title: "DevOps Workflow (EKS + GitOps)",
    summary: "GitHub Actions builds the images and Argo CD deploys them to AWS EKS with Helm, so the cluster always matches Git.",
    tech: ["aws", "docker", "kubernetes", "eks", "helm", "argocd", "github-actions", "gitops"],
    github: "https://github.com/Adityarrudola/devops-workflow",
    image: "/project-logo/devopsified.png",
  },

  {
    title: "CI/CD Pipeline with Jenkins",
    summary: "Jenkins pipeline that builds Docker images, pushes them to a registry and deploys to Azure, with approval gates and notifications.",
    tech: ["jenkins", "docker", "azure", "devops", "ci-cd", "dockerhub", "automation"],
    github: "https://github.com/Adityarrudola/cicd-Jenkins",
    image: "/project-logo/jenkins.png",
  },

  {
    title: "Azure App Service CI/CD Deployment",
    summary: "Node.js app on Azure App Service, deployed by GitHub Actions, with autoscaling, enforced HTTPS and Application Insights monitoring.",
    tech: ["azure", "nodejs", "github-actions", "application-insights", "devops", "express"],
    github: "https://github.com/Adityarrudola/node-app-service",
    image: "/project-logo/appservice.png",
  },

  {
    title: "Secure File Vault",
    summary: "Zero-trust file vault on AWS: Cognito MFA sign-in, short-lived credentials, per-department S3 access and KMS encryption, audited with CloudTrail.",
    tech: ["aws", "cognito", "iam", "s3", "kms", "amplify", "cloudtrail", "security"],
    github: "https://github.com/Adityarrudola/Secure-File-Vault",
    image: "/project-logo/filevault.png",
  },

  {
    title: "Expora: Virtual Travel Companion",
    summary: "Virtual travel app with 360° destination tours, built in React on a serverless AWS backend (Lambda, API Gateway, DynamoDB).",
    tech: ["aws", "react", "lambda", "api-gateway", "dynamodb", "s3", "ec2", "route53"],
    github: "https://github.com/Adityarrudola/Expora-VirtualTravelCompanion",
    image: "/project-logo/expora.png",
  }

];

export default function Portfolio() {
  return (
    <article className="portfolio active" style={{ paddingBottom: "50px" }}>
      <header>
        <Prompt cmd="ls ~/projects" />
        <h2 className="h2 article-title" style={{ marginBottom: "30px" }}>Portfolio</h2>
      </header>

      <section className="projects">
        {/* CSS Grid ensures the cards wrap perfectly */}
        <ul className="project-list" style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
          gap: '25px',
          listStyle: 'none',
          padding: 0 
        }}>
          {projects.map((project, index) => (
            <li key={index} className="project-item active">
              <a 
                href={project.github} 
                target="_blank" 
                rel="noopener noreferrer" 
                style={{ textDecoration: 'none', color: 'inherit' }}
              >
                
                {/* 1. Image Container with Fixed Aspect Ratio */}
                <figure className="project-img" style={{ 
                  position: 'relative', 
                  borderRadius: '16px', 
                  overflow: 'hidden',
                  margin: 0,
                  aspectRatio: '16 / 9', // Forces all images to the same shape
                  background: '#0d110f'
                }}>
                  <div className="project-item-icon-box">
                    <ion-icon name="eye-outline"></ion-icon>
                  </div>

                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: project.fit || 'cover', // Crops the image to fill the 16:9 box without stretching
                        display: 'block'
                      }}
                    />
                  ) : (
                    <div style={{
                      width: '100%',
                      height: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '20px',
                      textAlign: 'center',
                      background: 'linear-gradient(135deg, #2b2b2c 0%, #1e1e1f 100%)',
                      color: 'var(--term-green)',
                      fontWeight: '600',
                      fontSize: '1.1rem'
                    }}>
                      {project.title}
                    </div>
                  )}
                </figure>

                {/* 2. Project Content Section */}
                <div style={{ padding: '15px 5px' }}>
                  <h3 className="project-title" style={{ 
                    fontSize: '1.1rem', 
                    fontWeight: '600', 
                    margin: '0 0 8px 0',
                    color: '#fafafa'
                  }}>
                    {project.title}
                  </h3>
                  
                  <p className="project-summary" style={{ 
                    fontSize: '0.9rem', 
                    color: '#d6d6d6', 
                    lineHeight: '1.4',
                    marginBottom: '12px',
                    display: '-webkit-box',
                    WebkitLineClamp: '3', // Limits text to 3 lines
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden'
                  }}>
                    {project.summary}
                  </p>

                  {/* 3. Tech Stack Tags */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {project.tech.map((tag, i) => (
                      <span key={i} className="project-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

              </a>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}