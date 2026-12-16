const Resume = () => {
  return (
    <>
      <div id="resume" className="flex flex-col justify-center">
        <section id="header">
          <h1 className="text-carbon">Ido Diamant</h1>
          <h2>New York, NY</h2>
          <div className="flex flew-row justify-center gap-5">
            <h3>
              <a href="https:/www.linkedin.com/in/ido-diamant" target="_blank">
                Linkedin
              </a>
            </h3>
            <h3>|</h3>
            <h3>
              <a href="https:/www.github.com/diamantido" target="_blank">
                GitHub
              </a>
            </h3>
          </div>
        </section>
        <section id="summary" className="text-left">
          <h2 className="text-carbon">Summary</h2>
          <p>
            Software engineer with 4+ years of experience building public data
            platforms, cloud data pipelines, and LLM-powered tools. Led a major
            upgrade of a scientific data portal serving 250k+ annual users,
            operate an AWS pipeline that processes and serves 2M+ genomic
            sequencing samples, and build AI report-generation workflows
            integrating LLMs and data APIs. Python, Java, TypeScript/React, SQL,
            Docker, AWS; B.S. in Biomedical Engineering, Minor in Computer
            Science.
          </p>
        </section>
        <section id="experience" className="text-left">
          <h2 className="text-carbon">Work Experience</h2>
          <div className="flex justify-between">
            <h3>
              Bioincormatics Software Engineer, Icahn School of Medicine at
              Mount Sinai
            </h3>
            <h3>September 2022 - Present</h3>
          </div>
          <ul className="px-10 list-disc space-y-1 text-left">
            <li>
              <strong>
                Led full-stack development (Java, JavaScript) of Harmonizome 3.0
              </strong>
              , a public gene and protein data portal with 250k+ annual users,
              adding statistical dataset-overlap analysis, an AI chatbot backed
              by a Model Context Protocol (MCP) server, UMAP visualizations, and
              knowledge graph exports
            </li>
            <li>
              <strong>Expanded the Harmonizome knowledgebase by 33%</strong> by
              building Python/Pandas pipelines that processed and integrated 50+
              heterogeneous datasets into 30M+ gene-attribute associations,
              including benchmarking and visualization
            </li>
            <li>
              <strong>
                Operate and maintain the ARCHS4 cloud data-processing pipeline
                and website on AWS
              </strong>
              (ECS, EFS, RDS, S3, IAM) that uniformly aligns and serves 2M+
              genomic sequencing samples, with weekly processing and file
              packaging every two months
            </li>
            <li>
              <strong>Built LLM-based report generation workflows</strong> that
              re-analyze public genomic studies and compare gene-set overlaps,
              integrating APIs from multiple resources to produce summary
              reports with citations and figures while benchmarking report
              quality and citation integrity across 5 LLMs
            </li>
            <li>
              <strong>
                Presented technical work at NIH and NCI consortium meetings;
              </strong>
              won Best Poster at the Common Fund Data Ecosystem Spring '25
              meeting
            </li>
            <li>
              <strong>Annually mentored 2-3 lab trainees</strong> on best
              practices, data analysis tools, and data visualization
            </li>
          </ul>
        </section>
        <section id="publications" className="text-left">
          <h2 className="text-carbon">Selected Publications</h2>
          <ul className="px-10 list-disc space-y-1 text-left">
            <li>
              <b>Diamant, I.</b>, Clarke, D. J. B., Evangelista, J. E., Lingam,
              N. & Ma'ayan, A. Harmonizome 3.0: integrated knowledge about genes
              and proteins from diverse multi-omics resources. Nucleic Acids
              Res. 53, D1016-D1028 (2025)
            </li>
            <li>
              Taub, L. D., Gardner, J., <b>Diamant, I.</b>, Clarke, D. J. B. &
              Ma'ayan, A. Perturb-Seqr: Signature Search Engine Integrating
              Connectivity Mapping Resources. bioRxiv (2026)
            </li>
            <li>
              Evangelista, J. E. et al. The CFDE Workbench: Integrating Metadata
              and Processed Data from Common Fund Programs. J. Mol. Biol. 438,
              169631 (2026)
            </li>
          </ul>
        </section>
        <section id="skills" className="text-left">
          <h2 className="text-carbon">Technical Skills</h2>
          <ul className="space-y-1 text-left">
            <li>
              <strong>Languages:</strong> Python, Java, JavaScript/TypeScript,
              SQL, HTML/CSS
            </li>
            <li>
              <strong>Frameworks & Libraries:</strong> React, pandas,
              scikit-learn, PyTorch, TensorFlow, Keras AI/LLM:
              OpenAI/Gemini/Claude LLMs, Model Context Protocol (MCP), OpenAI
              Codex, Claude Code
            </li>
            <li>
              <strong>Cloud & Tools:</strong> AWS (ECS, EFS, RDS, S3, IAM),
              Docker, REST APIs, GitHub
            </li>
          </ul>
        </section>
        <section id="education" className="text-left">
          <h2 className="text-carbon">Education</h2>
          <div className="flex justify-between">
            <h3>University of Massachusetts Amherst</h3>
            <h3>May 2022</h3>
          </div>
          <ul className="space-y-1 text-left">
            <li>
              Bachelor of Science, <i>cum laude</i>, in Biomedical Engineering
            </li>
            <li>Minor in Computer Science</li>
            <li>Commonwealth Honors College Scholar with Great Distinction</li>
          </ul>
        </section>
        <section id="projects" className="text-left">
          <h2 className="text-carbon">Academic Projects</h2>
          <div className="flex justify-between">
            <h3>
              Honors Thesis: Classifying Retinal OCT Images with Deep Learning
            </h3>
            <h3>Fall 2021-Spring 2022</h3>
          </div>
          <ul className="px-10 list-disc space-y-1 text-left">
            <li>
              Implemented a ResNet CNN in Keras to classify healthy vs. diseased
              retinal OCT images, preprocessing the image dataset
            </li>
            <li>
              Defended the research before a thesis committee and wrote the
              manuscript
            </li>
          </ul>
          <div className="flex justify-between">
            <h3>Senior Design: CPR Guidance Device</h3>
            <h3>Fall 2021-Spring 2022</h3>
          </div>
          <ul className="px-10 list-disc space-y-1 text-left">
            <li>
              Developed Arduino C++ software, designed prototype with CAD/3D
              printing, built accelerometer circuit, and coordinated
              material/user testing for compact device to improve CPR technique
            </li>
            <li>
              Presented results to Baystate Health sponsor, professors, and
              peers
            </li>
          </ul>
        </section>
      </div>
    </>
  );
};

export default Resume;
