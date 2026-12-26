/**
 * All portfolio content lives in this one file.
 * Edit the values below to update the site; components read from here only.
 *
 * Optional fields: leave `portrait`, `github` or `hobbies` empty and the
 * related UI hides itself gracefully.
 */

export type Link = { label: string; href: string; display: string };

export type TimelineItem = {
  id: string;
  period: string;
  title: string;
  org: string;
  kind: "Experience" | "Education" | "Project" | "Training";
  summary: string;
  points?: string[];
  tags?: string[];
  highlight?: string;
  image?: { src: string; alt: string; width: number; height: number };
};

export type Metric = { value: string; label: string };

export type CaseStudy = {
  slug: string;
  title: string;
  kicker: string;
  year: string;
  category: string;
  role: string;
  status: string;
  stack: string[];
  /** Public source code for the project. Shown as a link in the case study. */
  repo?: string;
  pitch: string;
  cover?: { src: string; alt: string; width: number; height: number };
  gallery?: { src: string; alt: string; caption: string; width: number; height: number }[];
  overview: { problem: string; solution: string; role: string; result: string };
  metrics: Metric[];
  pipeline: { step: string; detail: string }[];
  code?: { file: string; language: string; source: string }[];
  testing?: { summary: string; checks: string[]; suites: { name: string; passed: number; total: number }[] };
  decisions: string[];
  limitations: string[];
  next: string[];
};

export const site = {
  name: "Sarvesswaran S",
  role: "Cloud, DevOps & AI Engineer",
  location: "Chennai, India",
  timezone: "Asia/Kolkata",
  availability: "Open to entry-level roles",
  /** Set NEXT_PUBLIC_SITE_URL for a custom domain; on Netlify the site address is picked up automatically. */
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  description:
    "Sarvesswaran S is a Cloud, DevOps and AI engineer in Chennai. M.Sc. Information Technology (SRM IST, 2026), AWS Academy Cloud Virtual Intern (Grade A), and builder of a real-time YOLOv4 animal intrusion detection system in Golang.",

  /** Put a photo at /public/images/portrait.jpg and set src to "/images/portrait.jpg". */
  portrait: {
    src: "/images/portrait.webp",
    alt: "Portrait of Sarvesswaran S in a dark suit and white shirt",
    width: 540,
    height: 800,
  } as null | { src: string; alt: string; width: number; height: number },

  hero: {
    eyebrow: "Cloud, DevOps & AI Engineer · Chennai",
    intro:
      "I build software that has to keep up with the real world. My M.Sc. project watches a live camera feed, recognises elephants, tigers and leopards with YOLOv4, and logs an alert in under 400 milliseconds.",
    facts: [
      { value: "~18 fps", label: "Real-time detection on a CPU" },
      { value: "Grade A", label: "AWS Academy Cloud Virtual Internship" },
      { value: "8.5", label: "M.Sc. CGPA, SRM IST" },
    ] as Metric[],
  },

  about: {
    lead:
      "I studied computer science in Coimbatore and information technology in Chennai, and I learn best by building things that have to work outside a notebook.",
    story: [
      "My B.Sc. at Sri Krishna Adithya College gave me the fundamentals. My M.Sc. at SRM Institute of Science and Technology is where I started putting the pieces together: a model, a service, a database and the cloud underneath them.",
      "Along the way I trained on AWS through the AWS Academy Cloud Virtual Internship, finished HCL GUVI's 110-hour employability program, and made AI tools part of how I write, test and document code.",
    ],
    facts: [
      { label: "Based in", value: "Chennai, India" },
      { label: "Focus", value: "Cloud, DevOps and applied AI" },
      { label: "Languages", value: "Golang, Python, Java, SQL" },
      { label: "Education", value: "M.Sc. Information Technology, 2026" },
    ],
    interests: [
      "Real-time computer vision",
      "Concurrent services in Go",
      "Cloud infrastructure on AWS and Google Cloud",
      "AI-assisted engineering",
    ],
  },

  timeline: [
    {
      id: "aws",
      period: "Jan – Mar 2025",
      title: "Cloud Virtual Intern",
      org: "AWS Academy · AICTE · EduSkills",
      kind: "Experience",
      highlight: "Grade A",
      summary: "A 10-week, remote internship on the AWS Academy curriculum.",
      points: [
        "Covered compute, storage, networking, security and cost management on AWS.",
        "Built hands-on lab environments with EC2, S3, IAM and VPC, and worked through issues with root-cause analysis.",
        "Worked in Agile sprints and documented findings for mentors and team leads.",
      ],
      tags: ["EC2", "S3", "IAM", "VPC", "CloudWatch"],
      image: {
        src: "/images/aws-certificate.webp",
        alt: "Certificate of Virtual Internship from AICTE, EduSkills and AWS Academy, January to March 2025",
        width: 628,
        height: 658,
      },
    },
    {
      id: "aids",
      period: "2026",
      title: "Animal Intrusion Detection System",
      org: "M.Sc. project · SRM IST",
      kind: "Project",
      summary: "Designed, built and tested a real-time YOLOv4 detector with a Go microservice backend.",
      points: ["18 of 18 unit and integration tests passed.", "About 18 fps on a CPU, under 400 ms from frame to alert."],
      tags: ["YOLOv4", "Golang", "MySQL"],
    },
    {
      id: "guvi",
      period: "Aug 2025 – Feb 2026",
      title: "Employability Enhancement Program",
      org: "HCL GUVI with SRM IST",
      kind: "Training",
      summary: "A 110-hour program on programming, problem solving and workplace skills.",
    },
    {
      id: "msc",
      period: "2024 – 2026",
      title: "M.Sc. Information Technology",
      org: "SRM Institute of Science and Technology, Chennai",
      kind: "Education",
      highlight: "CGPA 8.5",
      summary: "Postgraduate study in information technology, ending with the animal intrusion detection project.",
    },
    {
      id: "sms",
      period: "2024",
      title: "SMS Spam Detection",
      org: "NLP project",
      kind: "Project",
      summary: "Compared 7 classifiers on 5,500+ messages and shipped the best one as a Streamlit app.",
      tags: ["Python", "NLTK", "scikit-learn"],
    },
    {
      id: "bsc",
      period: "2021 – 2024",
      title: "B.Sc. Computer Science",
      org: "Sri Krishna Adithya College of Arts and Science, Coimbatore",
      kind: "Education",
      highlight: "CGPA 7.5",
      summary: "Undergraduate foundations in programming, data structures, databases and networks.",
    },
  ] as TimelineItem[],

  projects: [
    {
      slug: "aids",
      title: "Animal Intrusion Detection System",
      kicker: "Real-time computer vision",
      year: "2026",
      category: "Computer vision · Backend",
      role: "End to end: design, build, test",
      status: "18 / 18 tests passing",
      stack: ["YOLOv4", "GoCV", "OpenCV", "Golang", "Goroutines", "REST", "MySQL 8", "Postman"],
      repo: "https://github.com/sarvakavin/ANIMAL-INTRUSION-DETECTION-SYSTEM",
      pitch:
        "Spots elephants, tigers, leopards, wild boars and deer in a camera feed, and turns each sighting into a logged alert in under 400 ms.",
      cover: {
        src: "/images/aids-occluded.webp",
        alt: "Detector output: an elephant partly hidden by vegetation, boxed in red with confidence 0.82",
        width: 1375,
        height: 676,
      },
      gallery: [
        {
          src: "/images/aids-occluded.webp",
          alt: "An elephant partly hidden by vegetation, boxed in red",
          caption: "Occluded elephant, confidence 0.82",
          width: 1375,
          height: 676,
        },
        {
          src: "/images/aids-waterhole.webp",
          alt: "An elephant standing in a waterhole, boxed in red",
          caption: "Elephant at a waterhole, confidence 0.91",
          width: 602,
          height: 336,
        },
      ],
      overview: {
        problem:
          "Animals entering farms and villages damage crops and endanger lives. Watching by hand is slow, tiring and hard to scale across many cameras.",
        solution:
          "A concurrent Golang pipeline runs YOLOv4 through GoCV on every frame, filters weak and repeated detections, and sends each real sighting to a small REST service that stores it in MySQL.",
        role: "Requirements, architecture and data-flow design, the Go implementation, and unit and integration testing.",
        result: "About 18 fps on the test machine, under 200 ms from detection to database, and 18 of 18 tests passed.",
      },
      metrics: [
        { value: "~18 fps", label: "Real-time throughput on a CPU" },
        { value: "<200 ms", label: "Detection to MySQL record" },
        { value: "<400 ms", label: "Frame to alert, end to end" },
        { value: "18 / 18", label: "Unit and integration tests passed" },
      ],
      pipeline: [
        { step: "Capture", detail: "A USB camera, RTSP stream or video file is read by GoCV into a buffered Go channel." },
        { step: "Detect", detail: "YOLOv4 runs on a 416×416 blob at three scales, with confidence ≥ 0.5 and non-max suppression at IoU 0.4." },
        { step: "Filter", detail: "An alert threshold of 0.6 and a 30-second cooldown per class stop one animal from flooding alerts." },
        { step: "Alert", detail: "An async POST goes to a stateless Go microservice on /alert, so the video loop never waits." },
        { step: "Store", detail: "Each event is written to MySQL 8 (intrusion_events) with class, time and audit fields." },
      ],
      code: [
        {
          file: "detector.go",
          language: "go",
          source: `// Primary detector loop (excerpt)
func RunDetector(videoSource, cfgFile, weightsFile, alertEndpoint string, threshold float32) {
    webcam, err := gocv.OpenVideoCapture(videoSource)
    if err != nil { log.Fatal(err) }
    defer webcam.Close()

    net := gocv.ReadNetFromDarknet(cfgFile, weightsFile)
    net.SetPreferableBackend(gocv.NetBackendOpenCV)
    net.SetPreferableTarget(gocv.NetTargetCPU)
    defer net.Close()

    img := gocv.NewMat()
    for {
        if ok := webcam.Read(&img); !ok || img.Empty() { break }
        blob := gocv.BlobFromImage(img, 1.0/255.0, image.Pt(416, 416),
            gocv.NewScalar(0, 0, 0, 0), true, false)
        net.SetInput(blob, "")
        outputs := net.ForwardLayers(getOutputLayerNames(net))
        processDetections(img, outputs, threshold, alertEndpoint)
    }
}

func sendAlert(class, endpoint string) {
    payload := map[string]string{"class": class, "timestamp": time.Now().Format(time.RFC3339)}
    data, _ := json.Marshal(payload)
    go http.Post(endpoint, "application/json", bytes.NewBuffer(data)) // never blocks the video loop
}`,
        },
        {
          file: "alert/main.go",
          language: "go",
          source: `type AlertPayload struct {
    Timestamp string \`json:"timestamp"\`
    Class     string \`json:"class"\`
}

func alertHandler(w http.ResponseWriter, r *http.Request) {
    var payload AlertPayload
    if err := json.NewDecoder(r.Body).Decode(&payload); err != nil {
        http.Error(w, err.Error(), http.StatusBadRequest)
        return
    }
    _, err := db.Exec(\`INSERT INTO intrusion_events (class, timestamp, created_at, updated_at)
        VALUES (?, ?, NOW(), NOW())\`, payload.Class, payload.Timestamp)
    if err != nil {
        http.Error(w, "DB error", http.StatusInternalServerError)
        return
    }
    log.Printf("%s detected at %s", payload.Class, payload.Timestamp)
}

func main() {
    http.HandleFunc("/alert", alertHandler)
    log.Fatal(http.ListenAndServe(":55555", nil))
}`,
        },
        {
          file: "schema.sql",
          language: "sql",
          source: `CREATE TABLE IF NOT EXISTS intrusion_events (
    id         BIGINT       NOT NULL AUTO_INCREMENT,
    class      VARCHAR(100) NOT NULL,          -- detected animal class
    timestamp  DATETIME     NOT NULL,
    created_at DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP
                            ON UPDATE CURRENT_TIMESTAMP,
    deleted_at DATETIME     DEFAULT NULL,
    PRIMARY KEY (id),
    INDEX idx_class (class),
    INDEX idx_timestamp (timestamp)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;`,
        },
      ],
      testing: {
        summary:
          "Load-tested on a 10-minute wildlife video at 25 fps with no memory leaks, goroutine build-up or database connection exhaustion. Tests use Go's standard testing package, plus Postman for the API.",
        suites: [
          { name: "Unit tests", passed: 8, total: 8 },
          { name: "Integration tests", passed: 10, total: 10 },
        ],
        checks: [
          "Elephant detected in a live video stream",
          "Tiger detected and boxed",
          "Low-confidence detections suppressed",
          "Duplicate alerts blocked by the cooldown",
          "People and cars don't trigger animal alerts",
          "Several animals in one frame all alerted",
          "Concurrent alert requests handled without error",
        ],
      },
      decisions: [
        "Go over Python for the pipeline: goroutines and channels keep capture, inference and alerting running in parallel.",
        "One-stage YOLOv4: a single forward pass per frame is fast enough for live video.",
        "Alerts as a separate service: a slow database or network never slows detection.",
        "Privacy first: only the class and timestamp are stored, never video.",
      ],
      limitations: [
        "Trained mostly on daytime images, so night, rain and fog are weaker.",
        "CPU-only inference; edge devices would need YOLOv4-tiny or quantisation.",
        "One global confidence threshold; per-species thresholds would be better.",
      ],
      next: [
        "Containerise the alert service with Docker and run it on Kubernetes on AWS.",
        "Benchmark YOLOv8 and RT-DETR on cheaper edge hardware.",
        "Add infrared and thermal camera support for night-time detection.",
        "Trigger sirens, lights and SMS through IoT devices.",
      ],
    },
    {
      slug: "sms",
      title: "SMS Spam Detection",
      kicker: "Natural language processing",
      year: "2024",
      category: "NLP · Machine learning",
      role: "Data analysis, modelling, deployment",
      status: "Deployed on Streamlit",
      stack: ["Python", "NLTK", "scikit-learn", "pandas", "Streamlit"],
      repo: "https://github.com/sarvakavin/sms-spam",
      pitch:
        "Reads a text message and decides, in real time, whether it is spam. Built by comparing 7 classifiers on more than 5,500 real messages.",
      overview: {
        problem:
          "Spam messages waste attention and carry scams. A useful filter has to catch spam without flagging the messages people actually want.",
        solution:
          "I cleaned and analysed 5,500+ SMS messages in Python, prepared the text with NLTK, and benchmarked 7 classifiers with scikit-learn before shipping the best one.",
        role: "Data cleaning and analysis, feature preparation, model comparison and the Streamlit app.",
        result: "100% precision on the held-out test set, served through a real-time Streamlit web app.",
      },
      metrics: [
        { value: "5,500+", label: "Messages analysed" },
        { value: "7", label: "Classifiers compared" },
        { value: "100%", label: "Precision on the test set" },
      ],
      pipeline: [
        { step: "Clean", detail: "Load the dataset with pandas, remove duplicates and explore message patterns." },
        { step: "Prepare", detail: "Lower-case, tokenise and clean the text with NLTK." },
        { step: "Compare", detail: "Train and score 7 classifiers with scikit-learn." },
        { step: "Choose", detail: "Pick the model that keeps precision highest, so real messages are not flagged." },
        { step: "Ship", detail: "Serve live predictions in a Streamlit web app." },
      ],
      decisions: [
        "Precision first: a filter that hides real messages is worse than one that misses a little spam.",
        "Compare before committing: 7 models were measured on the same split before choosing one.",
        "A simple web app makes the model usable by anyone, not just in a notebook.",
      ],
      limitations: ["Trained on one public SMS dataset, so new spam styles may need retraining."],
      next: ["Retrain on newer message samples.", "Add explanations for why a message was flagged."],
    },
  ] as CaseStudy[],

  skills: [
    {
      group: "AI & computer vision",
      note: "Detection on live video, classic ML and NLP.",
      items: ["YOLOv4", "Darknet", "OpenCV", "GoCV", "Object detection", "CNNs", "NLP", "NLTK", "scikit-learn", "pandas", "NumPy", "Streamlit"],
    },
    {
      group: "Backend & languages",
      note: "Concurrent services and the data behind them.",
      items: ["Golang", "Goroutines & channels", "net/http", "REST APIs", "Python", "Java", "SQL", "MySQL", "Bash", "Postman"],
    },
    {
      group: "Cloud",
      note: "Hands-on AWS labs, plus Google Cloud.",
      items: ["AWS EC2", "S3", "IAM", "VPC", "CloudWatch", "Cloud Run", "Compute Engine", "BigQuery", "Cloud Storage"],
    },
    {
      group: "DevOps",
      note: "Containers, infrastructure as code, pipelines.",
      items: ["Docker", "Kubernetes", "GKE", "Terraform", "GitHub Actions", "CI/CD", "Git", "YAML", "Linux"],
    },
    {
      group: "GenAI & agentic AI",
      note: "Daily tools, used with care.",
      items: ["Claude", "Amazon Bedrock basics", "Vertex AI ADK basics", "Prompt engineering", "AI-assisted scripting & docs"],
    },
    {
      group: "Monitoring",
      note: "Seeing problems early.",
      items: ["Cloud Monitoring", "Cloud Logging", "Grafana", "Alerting", "Root-cause analysis"],
    },
  ],

  achievements: {
    highlights: [
      { value: "A", label: "Grade in the AWS Academy Cloud Virtual Internship" },
      { value: "8.5", label: "CGPA, M.Sc. Information Technology" },
      { value: "18/18", label: "Tests passed on the detection system" },
      { value: "100%", label: "Precision of the spam classifier" },
    ] as Metric[],
    certifications: [
      { title: "AWS Academy Cloud Virtual Internship", issuer: "AICTE · EduSkills · AWS Academy", detail: "Grade A · 2025", area: "Cloud" },
      { title: "Claude with Amazon Bedrock", issuer: "Anthropic Academy", detail: "Generative AI", area: "AI" },
      { title: "AI Fluency for Students", issuer: "Anthropic Academy", detail: "Generative AI", area: "AI" },
      { title: "Prompt Engineering for ChatGPT", issuer: "Vanderbilt University · Coursera", detail: "Feb 2026", area: "AI" },
      { title: "Employability Enhancement Program", issuer: "HCL GUVI with SRM IST", detail: "110 hours · 2025–26", area: "Training" },
      { title: "Python Programming and Web Technology", issuer: "Coursera", detail: "Programming", area: "Programming" },
    ],
  },

  beyond: {
    intro: "Outside coursework, most of my time goes into learning tools properly and finding where AI genuinely helps.",
    workflow: [
      { step: "I specify", detail: "Clear context, constraints and the output I expect." },
      { step: "AI drafts", detail: "Scripts, configs, tests and documentation." },
      { step: "I verify", detail: "Read every line, run it, check logs, try the edge cases." },
      { step: "I own it", detail: "Nothing ships that I can't explain in an interview." },
    ],
    exploring: ["Newer detectors: YOLOv8 and RT-DETR", "Running Go services on Kubernetes", "Night vision with thermal cameras"],
    /** Add hobbies here, e.g. { title: "Photography", detail: "Street and wildlife" }. Hidden while empty. */
    hobbies: [] as { title: string; detail: string }[],
  },

  contact: {
    email: "sarvesswarans@gmail.com",
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/sarvesswaran-s", display: "in/sarvesswaran-s" },
      { label: "Phone", href: "tel:+917810024150", display: "+91 78100 24150" },
    ] as Link[],
    /** e.g. "https://github.com/username". Hidden while empty. */
    github: "https://github.com/sarvakavin",
  },
};

export type Site = typeof site;
