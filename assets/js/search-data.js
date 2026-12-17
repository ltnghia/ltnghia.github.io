// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-home",
    title: "Home",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-cv",
          title: "CV",
          description: "The academic curriculum vitae of Dr. Trung-Nghia Le, Senior Researcher and Lecturer at University of Science, VNU-HCM.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-publications",
          title: "Publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects-of-mslab",
          title: "Projects of MSLab",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-demo",
          title: "Demo",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/demo/";
          },
        },{id: "nav-people",
          title: "People",
          description: "Members and collaborators of the lab.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/people/";
          },
        },{id: "nav-courses",
          title: "Courses",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/course/";
          },
        },{id: "nav-thesis",
          title: "Thesis",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/thesis/";
          },
        },{id: "post-a-post-with-image-galleries",
      
        title: "a post with image galleries",
      
      description: "this is what included image galleries could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/photo-gallery/";
        
      },
    },{id: "post-a-post-with-tabs",
      
        title: "a post with tabs",
      
      description: "this is what included tabs in a post could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/tabs/";
        
      },
    },{id: "post-a-post-with-typograms",
      
        title: "a post with typograms",
      
      description: "this is what included typograms code could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/typograms/";
        
      },
    },{id: "post-a-post-that-can-be-cited",
      
        title: "a post that can be cited",
      
      description: "this is what a post that can be cited looks like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/post-citation/";
        
      },
    },{id: "post-a-post-with-pseudo-code",
      
        title: "a post with pseudo code",
      
      description: "this is what included pseudo code could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/pseudocode/";
        
      },
    },{id: "post-a-post-with-code-diff",
      
        title: "a post with code diff",
      
      description: "this is how you can display code diffs",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/code-diff/";
        
      },
    },{id: "post-a-post-with-advanced-image-components",
      
        title: "a post with advanced image components",
      
      description: "this is what advanced image components could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/advanced-images/";
        
      },
    },{id: "post-a-post-with-vega-lite",
      
        title: "a post with vega lite",
      
      description: "this is what included vega lite code could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/vega-lite/";
        
      },
    },{id: "post-a-post-with-geojson",
      
        title: "a post with geojson",
      
      description: "this is what included geojson code could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/geojson-map/";
        
      },
    },{id: "post-a-post-with-echarts",
      
        title: "a post with echarts",
      
      description: "this is what included echarts code could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/echarts/";
        
      },
    },{id: "post-a-post-with-chart-js",
      
        title: "a post with chart.js",
      
      description: "this is what included chart.js code could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/chartjs/";
        
      },
    },{id: "post-a-post-with-tikzjax",
      
        title: "a post with TikZJax",
      
      description: "this is what included TikZ code could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2023/tikzjax/";
        
      },
    },{id: "post-a-post-with-bibliography",
      
        title: "a post with bibliography",
      
      description: "an example of a blog post with bibliography",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2023/post-bibliography/";
        
      },
    },{id: "post-a-post-with-jupyter-notebook",
      
        title: "a post with jupyter notebook",
      
      description: "an example of a blog post with jupyter notebook",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2023/jupyter-notebook/";
        
      },
    },{id: "post-a-post-with-custom-blockquotes",
      
        title: "a post with custom blockquotes",
      
      description: "an example of a blog post with custom blockquotes",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2023/custom-blockquotes/";
        
      },
    },{id: "post-a-post-with-table-of-contents-on-a-sidebar",
      
        title: "a post with table of contents on a sidebar",
      
      description: "an example of a blog post with table of contents on a sidebar",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2023/sidebar-table-of-contents/";
        
      },
    },{id: "post-a-post-with-audios",
      
        title: "a post with audios",
      
      description: "this is what included audios could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2023/audios/";
        
      },
    },{id: "post-a-post-with-videos",
      
        title: "a post with videos",
      
      description: "this is what included videos could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2023/videos/";
        
      },
    },{id: "post-displaying-beautiful-tables-with-bootstrap-tables",
      
        title: "displaying beautiful tables with Bootstrap Tables",
      
      description: "an example of how to use Bootstrap Tables",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2023/tables/";
        
      },
    },{id: "post-a-post-with-table-of-contents",
      
        title: "a post with table of contents",
      
      description: "an example of a blog post with table of contents",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2023/table-of-contents/";
        
      },
    },{id: "post-a-post-with-giscus-comments",
      
        title: "a post with giscus comments",
      
      description: "an example of a blog post with giscus comments",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2022/giscus-comments/";
        
      },
    },{id: "post-a-post-with-redirect",
      
        title: "a post with redirect",
      
      description: "you can also redirect to assets like pdf",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/assets/pdf/example_pdf.pdf";
        
      },
    },{id: "post-a-post-with-diagrams",
      
        title: "a post with diagrams",
      
      description: "an example of a blog post with diagrams",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2021/diagrams/";
        
      },
    },{id: "post-a-distill-style-blog-post",
      
        title: "a distill-style blog post",
      
      description: "an example of a distill-style blog post and main elements",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2021/distill/";
        
      },
    },{id: "post-a-post-with-twitter",
      
        title: "a post with twitter",
      
      description: "an example of a blog post with twitter",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2020/twitter/";
        
      },
    },{id: "post-a-post-with-disqus-comments",
      
        title: "a post with disqus comments",
      
      description: "an example of a blog post with disqus comments",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2015/disqus-comments/";
        
      },
    },{id: "post-a-post-with-math",
      
        title: "a post with math",
      
      description: "an example of a blog post with some math",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2015/math/";
        
      },
    },{id: "post-a-post-with-code",
      
        title: "a post with code",
      
      description: "an example of a blog post with some code",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2015/code/";
        
      },
    },{id: "post-a-post-with-images",
      
        title: "a post with images",
      
      description: "this is what included images could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2015/images/";
        
      },
    },{id: "post-a-post-with-formatting-and-links",
      
        title: "a post with formatting and links",
      
      description: "march &amp; april, looking forward to summer",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2015/formatting-and-links/";
        
      },
    },{id: "news-a-paper-about-salient-object-segmentation-is-accepted-to-psivt-2015",
          title: 'A paper about salient object segmentation is accepted to PSIVT 2015.',
          description: "",
          section: "News",},{id: "news-rank-3-in-densely-annotated-videosegmentation-davis-challenge-semi-supervised-segmentation-track-cvpr-2017",
          title: 'Rank 3 in Densely Annotated VIdeoSegmentation (DAVIS) Challenge (Semi-Supervised Segmentation Track), CVPR 2017....',
          description: "",
          section: "News",},{id: "news-a-paper-about-salient-object-segmentation-is-accepted-to-bmvc-2017",
          title: 'A paper about salient object segmentation is accepted to BMVC 2017.',
          description: "",
          section: "News",},{id: "news-a-paper-about-style-transfer-is-accepted-to-wacv-2018",
          title: 'A paper about style transfer is accepted to WACV 2018.',
          description: "",
          section: "News",},{id: "news-rank-6-in-densely-annotated-video-segmentation-davis-challenge-semi-supervised-segmentation-track-cvpr-2018",
          title: 'Rank 6 in Densely Annotated VIdeo Segmentation (DAVIS) Challenge (Semi-Supervised Segmentation Track), CVPR...',
          description: "",
          section: "News",},{id: "news-an-article-about-salient-object-segmentation-is-accepted-to-ieee-trans-on-image-processing-tip-2018",
          title: 'An article about salient object segmentation is accepted to IEEE Trans. on Image...',
          description: "",
          section: "News",},{id: "news-a-paper-about-salient-object-segmentation-is-accepted-to-wacv-2019",
          title: 'A paper about salient object segmentation is accepted to WACV 2019.',
          description: "",
          section: "News",},{id: "news-an-article-about-camouflaged-object-segmentation-is-accepted-to-cviu-journal-2019",
          title: 'An article about camouflaged object segmentation is accepted to CVIU journal, 2019.',
          description: "",
          section: "News",},{id: "news-rank-3-in-densely-annotated-video-segmentation-davis-challenge-semi-supervised-segmentation-track-cvpr-2019",
          title: 'Rank 3 in Densely Annotated VIdeo Segmentation (DAVIS) Challenge (Semi-Supervised Segmentation Track), CVPR...',
          description: "",
          section: "News",},{id: "news-rank-8-in-ai-city-challenge-track-3-cvpr-2019",
          title: 'Rank 8 in AI City Challenge (Track 3), CVPR 2019.',
          description: "",
          section: "News",},{id: "news-rank-25-in-ai-city-challenge-track-2-cvpr-2019-out-of-84-team-submissions",
          title: 'Rank 25 in AI City Challenge (Track 2), CVPR 2019 (out of 84...',
          description: "",
          section: "News",},{id: "news-a-paper-about-object-detection-is-accepted-to-wacv-2020",
          title: 'A paper about object detection is accepted to WACV 2020.',
          description: "",
          section: "News",},{id: "news-one-crest-aip-proposal-is-funded-may-2020",
          title: 'One CREST AIP proposal is funded (May 2020).',
          description: "",
          section: "News",},{id: "news-rank-5-in-ai-city-challenge-track-4-cvpr-2020",
          title: 'Rank 5 in AI City Challenge (Track 4), CVPR 2020.',
          description: "",
          section: "News",},{id: "news-rank-10-in-ai-city-challenge-track-1-cvpr-2020",
          title: 'Rank 10 in AI City Challenge (Track 1), CVPR 2020.',
          description: "",
          section: "News",},{id: "news-rank-4-in-densely-annotated-video-segmentation-davis-challenge-semi-supervised-segmentation-track-cvpr-2020",
          title: 'Rank 4 in Densely Annotated VIdeo Segmentation (DAVIS) Challenge (Semi-Supervised Segmentation Track), CVPR...',
          description: "",
          section: "News",},{id: "news-a-paper-about-object-detection-is-accepted-to-intelligent-vehicles-symposium-iv-2020",
          title: 'A paper about object detection is accepted to Intelligent Vehicles Symposium (IV) 2020....',
          description: "",
          section: "News",},{id: "news-a-paper-about-text-to-image-is-accepted-to-acm-multimedia-2020-demo-track",
          title: 'A paper about text-to-image is accepted to ACM Multimedia 2020, demo track.',
          description: "",
          section: "News",},{id: "news-one-jsps-kakenhi-proposal-is-funded-september-2020",
          title: 'One JSPS KAKENHI proposal is funded (September 2020).',
          description: "",
          section: "News",},{id: "news-two-papers-video-object-segmentation-and-camouflaged-instance-segmentation-are-accepted-to-aaai-2021-demonstration-program",
          title: 'Two papers (video object segmentation and camouflaged instance segmentation) are accepted to AAAI...',
          description: "",
          section: "News",},{id: "news-call-for-papers-special-issue-advanced-artificial-intelligence-in-mixed-reality-applications-of-journal-of-electronics",
          title: 'Call for papers: Special Issue “[Advanced Artificial Intelligence in Mixed Reality Applications]” of...',
          description: "",
          section: "News",},{id: "news-an-article-about-camouflaged-object-segmentation-is-accepted-to-ieee-access-2021",
          title: 'An article about camouflaged object segmentation is accepted to IEEE Access, 2021.',
          description: "",
          section: "News",},{id: "news-one-jsps-kakenhi-proposal-is-funded-march-2021",
          title: 'One JSPS KAKENHI proposal is funded (March 2021).',
          description: "",
          section: "News",},{id: "news-a-paper-about-adversarial-examples-is-accepted-to-workshop-of-media-forensics-cvpr-2021",
          title: 'A paper about adversarial examples is accepted to Workshop of Media Forensics, CVPR...',
          description: "",
          section: "News",},{id: "news-one-crest-aip-proposal-is-funded-june-2021",
          title: 'One CREST AIP proposal is funded (June 2021).',
          description: "",
          section: "News",},{id: "news-a-paper-about-deepfake-detection-is-accepted-to-iccv-2021-acceptance-rate-25-9",
          title: 'A paper about deepfake detection is accepted to ICCV 2021 (Acceptance rate 25.9%)....',
          description: "",
          section: "News",},{id: "news-an-article-about-face-analysis-is-accepted-to-journal-of-imaging-2021",
          title: 'An article about face analysis is accepted to Journal of Imaging, 2021.',
          description: "",
          section: "News",},{id: "news-an-article-about-camouflaged-instance-segmentation-is-accepted-to-ieee-trans-on-image-processing-tip-2021",
          title: 'An article about camouflaged instance segmentation is accepted to IEEE Trans. on Image...',
          description: "",
          section: "News",},{id: "news-an-article-about-deepfake-is-accepted-as-a-book-chapter-of-frontiers-in-fake-media-generation-and-detection-2021",
          title: 'An article about deepfake is accepted as a book chapter of Frontiers in...',
          description: "",
          section: "News",},{id: "news-an-article-about-video-object-segmentation-is-accepted-to-mva-journal-2022",
          title: 'An article about video object segmentation is accepted to MVA journal, 2022.',
          description: "",
          section: "News",},{id: "news-an-article-about-aquatic-animal-segmentation-will-be-presented-at-cv4animal-workshop-cvpr-2022",
          title: 'An article about aquatic animal segmentation will be presented at CV4Animal Workshop, CVPR...',
          description: "",
          section: "News",},{id: "news-a-poster-paper-about-public-speaking-simulator-is-accepted-to-ismar-2022",
          title: 'A poster paper about public speaking simulator is accepted to ISMAR, 2022.',
          description: "",
          section: "News",},{id: "news-a-paper-about-adversarial-example-is-accepted-to-wifs-2022",
          title: 'A paper about adversarial example is accepted to WIFS, 2022.',
          description: "",
          section: "News",},{id: "news-two-papers-multimedia-security-and-adversarial-example-are-accepted-to-wacv-2023",
          title: 'Two papers (multimedia security and adversarial example) are accepted to WACV, 2023.',
          description: "",
          section: "News",},{id: "news-we-organize-two-tracks-of-animar-challenge-at-shrec-2023",
          title: 'We organize two tracks of ANIMAR Challenge at SHREC 2023.',
          description: "",
          section: "News",},{id: "news-two-poster-papers-are-accepted-to-ismar-2023",
          title: 'Two poster papers are accepted to ISMAR, 2023.',
          description: "",
          section: "News",},{id: "news-our-virtual-try-on-paper-is-nominated-for-best-poster-at-ismar-2023",
          title: 'Our virtual try-on paper is nominated for Best Poster at ISMAR 2023.',
          description: "",
          section: "News",},{id: "news-two-papers-are-accepted-to-psivt-2023-one-achieved-best-paper-award",
          title: 'Two papers are accepted to PSIVT, 2023 (one achieved Best Paper Award)',
          description: "",
          section: "News",},{id: "news-we-organize-medico-track-of-mediaeval-mmm-2024",
          title: 'We organize Medico track of MediaEval, MMM, 2024.',
          description: "",
          section: "News",},{id: "news-a-paper-about-self-supervised-learning-is-accepted-to-mmm-2024-oral-presentation",
          title: 'A paper about self-supervised learning is accepted to MMM, 2024 (Oral presentation).',
          description: "",
          section: "News",},{id: "news-a-paper-about-few-shot-instance-segmentation-is-accepted-to-aaai-2024-oral-presentation",
          title: 'A paper about few-shot instance segmentation is accepted to AAAI, 2024 (Oral presentation)....',
          description: "",
          section: "News",},{id: "news-an-article-is-accepted-to-the-journal-of-imaging-informatics-in-medicine-2024",
          title: 'An article is accepted to the Journal of Imaging Informatics in Medicine, 2024....',
          description: "",
          section: "News",},{id: "news-two-papers-are-accepted-to-chi-late-breaking-work-track-2024",
          title: 'Two papers are accepted to CHI (Late Breaking Work track), 2024.',
          description: "",
          section: "News",},{id: "news-we-achieve-top-1-result-in-the-cvpr-syntagen-challenge-2024",
          title: 'We achieve top-1 result in the CVPR SyntaGen Challenge, 2024.',
          description: "",
          section: "News",},{id: "news-we-organize-1st-workshop-on-large-vision-language-model-learning-and-applications-lava-accv-2024",
          title: 'We organize 1st Workshop on Large Vision-Language Model Learning and Applications (LAVA), ACCV,...',
          description: "",
          section: "News",},{id: "news-my-student-quang-binh-nguyen-joins-vinai-residency-2024",
          title: 'My student Quang-Binh Nguyen joins VinAI Residency, 2024',
          description: "",
          section: "News",},{id: "news-two-poster-papers-are-accepted-to-ismar-2024",
          title: 'Two poster papers are accepted to ISMAR, 2024.',
          description: "",
          section: "News",},{id: "news-two-papers-are-accepted-to-accv-2024",
          title: 'Two papers are accepted to ACCV, 2024.',
          description: "",
          section: "News",},{id: "news-some-papers-are-accepted-to-soict-2024",
          title: 'Some papers are accepted to SoICT, 2024.',
          description: "",
          section: "News",},{id: "news-a-paper-about-camouflage-segmentation-is-accepted-to-wacv-2025",
          title: 'A paper about camouflage segmentation is accepted to WACV, 2025.',
          description: "",
          section: "News",},{id: "news-we-organize-advancing-vision-language-ai-for-ent-endoscopy-analysis-entrep-challenge-acm-mm-2025",
          title: 'We organize Advancing Vision-Language AI for ENT Endoscopy Analysis (ENTRep) Challenge, ACM MM,...',
          description: "",
          section: "News",},{id: "news-we-organize-event-enriched-image-analysis-eventa-challenge-acm-mm-2025",
          title: 'We organize Event-Enriched Image Analysis (EVENTA) Challenge, ACM MM, 2025.',
          description: "",
          section: "News",},{id: "news-we-organize-2nd-workshop-on-large-vision-language-model-learning-and-applications-lava-acm-mm-2025",
          title: 'We organize 2nd Workshop on Large Vision-Language Model Learning and Applications (LAVA), ACM...',
          description: "",
          section: "News",},{id: "news-we-organize-1st-workshop-on-ambiguous-object-analysis-in-computer-vision-aocv-acm-mm-2025",
          title: 'We organize 1st Workshop on Ambiguous Object Analysis in Computer Vision (AOCV), ACM...',
          description: "",
          section: "News",},{id: "news-we-organize-cbmi-special-session-multimedia-ai-in-modern-cb-retrieval-challenges-and-applications-2025",
          title: 'We organize CBMI Special Session “Multimedia AI in Modern CB Retrieval: Challenges and...',
          description: "",
          section: "News",},{id: "news-three-papers-image-generation-and-application-are-accepted-to-iccci-2025",
          title: 'Three papers (image generation and application) are accepted to ICCCI, 2025.',
          description: "",
          section: "News",},{id: "news-an-article-about-camouflage-segmentation-is-accepted-to-journal-of-neural-computing-amp-amp-applications-2025",
          title: 'An article about camouflage segmentation is accepted to Journal of Neural Computing &amp;amp;amp;...',
          description: "",
          section: "News",},{id: "news-a-paper-about-3d-retrieval-is-accepted-to-mapr-2025",
          title: 'A paper about 3D retrieval is accepted to MAPR, 2025.',
          description: "",
          section: "News",},{id: "news-a-paper-about-information-retrieval-is-accepted-to-cbmi-2025",
          title: 'A paper about information retrieval is accepted to CBMI, 2025.',
          description: "",
          section: "News",},{id: "news-a-paper-about-semi-supervised-segmentation-is-accepted-to-miccai-workshop-2025",
          title: 'A paper about semi-supervised segmentation is accepted to MICCAI Workshop, 2025.',
          description: "",
          section: "News",},{id: "news-openeventsv1-dataset-is-accepted-to-acm-mm-2025",
          title: 'OpenEventsV1 dataset is accepted to ACM MM, 2025.',
          description: "",
          section: "News",},{id: "news-some-challenge-and-demo-papers-are-accepted-to-acm-mm-2025",
          title: 'Some challenge and demo papers are accepted to ACM MM, 2025.',
          description: "",
          section: "News",},{id: "news-some-papers-are-accepted-to-soict-2025",
          title: 'Some papers are accepted to SoICT 2025.',
          description: "",
          section: "News",},{id: "news-our-fashion-retrieval-paper-achieved-best-poster-award-at-soict-2025",
          title: 'Our fashion retrieval paper achieved Best Poster Award at SOICT 2025.',
          description: "",
          section: "News",},{id: "news-a-paper-about-personalized-image-generation-is-accepted-to-neurocomputing",
          title: 'A paper about personalized image generation is accepted to Neurocomputing.',
          description: "",
          section: "News",},{id: "news-a-paper-about-storytelling-is-accepted-as-poster-at-chi-2026",
          title: 'A paper about storytelling is accepted as poster at CHI 2026.',
          description: "",
          section: "News",},{id: "news-a-paper-about-chest-x-ray-classification-is-accepted-as-oral-presentation-at-isbi-2026",
          title: 'A paper about chest x-ray classification is accepted as oral presentation at ISBI...',
          description: "",
          section: "News",},{id: "news-a-paper-about-image-editing-is-accepted-to-icme-2026",
          title: 'A paper about image editing is accepted to ICME 2026.',
          description: "",
          section: "News",},{id: "news-a-paper-about-information-retrieval-is-accepted-to-journal-ai-amp-amp-society",
          title: 'A paper about information retrieval is accepted to journal AI &amp;amp;amp; Society.',
          description: "",
          section: "News",},{id: "news-vietfashion-dataset-is-accepted-to-icmr-2026",
          title: 'VietFashion dataset is accepted to ICMR 2026.',
          description: "",
          section: "News",},{id: "news-two-papers-about-image-editing-and-image-retrieval-are-accepted-to-iccci-2026",
          title: 'Two papers about image editing and image retrieval are accepted to ICCCI 2026....',
          description: "",
          section: "News",},{id: "news-a-paper-about-image-editing-is-accepted-to-ieee-transactions-on-multimedia",
          title: 'A paper about image editing is accepted to IEEE Transactions on Multimedia.',
          description: "",
          section: "News",},{id: "news-a-paper-about-image-generation-is-accepted-to-iros-2026",
          title: 'A paper about image generation is accepted to IROS 2026.',
          description: "",
          section: "News",},{id: "news-a-paper-about-image-generation-is-accepted-to-pattern-recognition-letters",
          title: 'A paper about image generation is accepted to Pattern Recognition Letters.',
          description: "",
          section: "News",},{id: "news-two-papers-are-accepted-to-mapr-2026",
          title: 'Two papers are accepted to MAPR 2026.',
          description: "",
          section: "News",},{id: "news-a-paper-is-accepted-to-chira-2026",
          title: 'A paper is accepted to CHIRA 2026.',
          description: "",
          section: "News",},{id: "news-a-paper-about-image-generation-is-accepted-to-neurocomputing",
          title: 'A paper about image generation is accepted to Neurocomputing.',
          description: "",
          section: "News",},{id: "news-a-paper-about-image-generation-is-accepted-to-ieee-multimedia",
          title: 'A paper about image generation is accepted to IEEE MultiMedia.',
          description: "",
          section: "News",},{id: "news-a-paper-about-sketch-generation-is-accepted-to-siggraph-asia-2026",
          title: 'A paper about sketch generation is accepted to SIGGRAPH ASIA 2026.',
          description: "",
          section: "News",},{id: "news-two-papers-are-accepted-to-acompa-2026",
          title: 'Two papers are accepted to ACOMPA 2026.',
          description: "",
          section: "News",},{id: "news-three-papers-are-accepted-to-fdse-2026",
          title: 'Three papers are accepted to FDSE 2026.',
          description: "",
          section: "News",},{id: "news-a-paper-about-image-generation-is-accepted-to-neurips-2026",
          title: 'A paper about image generation is accepted to NeurIPS 2026.',
          description: "",
          section: "News",},{id: "news-two-papers-about-sketch-generation-are-accepted-to-wacv-2027",
          title: 'Two papers about sketch generation are accepted to WACV 2027.',
          description: "",
          section: "News",},{id: "news-two-papers-are-accepted-to-mmm-2027",
          title: 'Two papers are accepted to MMM 2027.',
          description: "",
          section: "News",},{id: "news-some-papers-are-accepted-to-soict-2026",
          title: 'Some papers are accepted to SoICT 2026.',
          description: "",
          section: "News",},{id: "news-two-papers-about-image-video-generation-are-accepted-to-iclr-2027",
          title: 'Two papers about image/video generation are accepted to ICLR 2027.',
          description: "",
          section: "News",},{id: "projects-project-4",
          title: 'project 4',
          description: "another without an image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{id: "projects-project-5",
          title: 'project 5',
          description: "a project with a background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project/";
            },},{id: "projects-project-6",
          title: 'project 6',
          description: "a project with no image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project/";
            },},{id: "projects-project-7",
          title: 'project 7',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_project/";
            },},{id: "projects-project-8",
          title: 'project 8',
          description: "an other project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_project/";
            },},{id: "projects-project-9",
          title: 'project 9',
          description: "another project with an image 🎉",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_project/";
            },},{id: "projects-aas",
          title: 'AAS',
          description: "Fine-grained aquatic animal species dataset with 46 distinct categories",
          section: "Projects",handler: () => {
              window.location.href = "/projects/AAS/";
            },},{id: "projects-acs-nnu-net",
          title: 'ACS-nnU-Net',
          description: "Efficient 3D brain tumor segmentation with Axial-Coronal-Sagittal embedding",
          section: "Projects",handler: () => {
              window.location.href = "/projects/ACS-nnU-Net/";
            },},{id: "projects-adof",
          title: 'ADOF',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/ADOF/";
            },},{id: "projects-aibl",
          title: 'AIBL',
          description: "Dense Object Generation",
          section: "Projects",handler: () => {
              window.location.href = "/projects/AIBL/";
            },},{id: "projects-air",
          title: 'AIR',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/AIR/";
            },},{id: "projects-artvista",
          title: 'ARtVista',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/ARtVista/";
            },},{id: "projects-accident-detection",
          title: 'Accident Detection',
          description: "Accident detection in dashboard cameras",
          section: "Projects",handler: () => {
              window.location.href = "/projects/AccidentDetection/";
            },},{id: "projects-aegisai",
          title: 'AegisAI',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/AegisAI/";
            },},{id: "projects-cpam",
          title: 'CPAM',
          description: "Context-Preserving Adaptive Manipulation for Zero-Shot Real Image Editing",
          section: "Projects",handler: () => {
              window.location.href = "/projects/CPAM/";
            },},{id: "projects-camo",
          title: 'CAMO',
          description: "Pioneering work on camouflaged object segmentation",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Camo/";
            },},{id: "projects-camofa",
          title: 'CamoFA',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/CamoFA/";
            },},{id: "projects-camo",
          title: 'CAMO++',
          description: "Camouflaged instance segmentation in-the-wild",
          section: "Projects",handler: () => {
              window.location.href = "/projects/CamoPP/";
            },},{id: "projects-copfb",
          title: 'CoPFB',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/CoPFB/";
            },},{id: "projects-cogcanvas",
          title: 'CogCanvas',
          description: "A Benchmark for Evaluating Multi-Subject Reference-Based Image Generation",
          section: "Projects",handler: () => {
              window.location.href = "/projects/CogCanvas/";
            },},{id: "projects-context2canvas",
          title: 'Context2Canvas',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Context2Canvas/";
            },},{id: "projects-corecalib",
          title: 'CoreCalib',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/CoreCalib/";
            },},{id: "projects-countersketch",
          title: 'CounterSketch',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/CounterSketch/";
            },},{id: "projects-dm-vton",
          title: 'DM-VTON',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/DM-VTON/";
            },},{id: "projects-danceduo",
          title: 'DanceDuo',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/DanceDuo/";
            },},{id: "projects-dancefusion",
          title: 'DanceFusion',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/DanceFusion/";
            },},{id: "projects-edit3dgs",
          title: 'Edit3DGS',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Edit3DGS/";
            },},{id: "projects-event-generation",
          title: 'Event Generation',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/EventGeneration/";
            },},{id: "projects-eventa",
          title: 'EVENTA',
          description: "Event-Enriched Image Analysis project enriches images with event-level understanding to reveal story beyond pixels",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Eventa/";
            },},{id: "projects-fashsketch",
          title: 'FashSketch',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/FashSketch/";
            },},{id: "projects-fashionadv",
          title: 'FashionAdv',
          description: "Fashion-guided adversarial attack",
          section: "Projects",handler: () => {
              window.location.href = "/projects/FashionAdv/";
            },},{id: "projects-focusdiff",
          title: 'FocusDiff',
          description: "A tuning-free framework for precise region-specific image manipulation based on refocusing cross-attention.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/FocusDiff/";
            },},{id: "projects-forgedcalamity",
          title: 'ForgedCalamity',
          description: "Challenging synthetic disaster detection with cross-domain evaluation on unseen diffusion models.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/ForgedCalamity/";
            },},{id: "projects-gear",
          title: 'GEAR',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/GEAR/";
            },},{id: "projects-gunnel",
          title: 'GUNNEL',
          description: "Multi-model fusion and guided mixup augmentation for robust aquatic animal instance segmentation",
          section: "Projects",handler: () => {
              window.location.href = "/projects/GUNNEL/";
            },},{id: "projects-garmentsketch",
          title: 'GarmentSketch',
          description: "A novel dataset comprising over 26,275 fashion sketches across 21 garment categories, each paired with detailed textual descriptions.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/GarmentSketch/";
            },},{id: "projects-genflow",
          title: 'GenFlow',
          description: "Coming soon",
          section: "Projects",handler: () => {
              window.location.href = "/projects/GenFlow/";
            },},{id: "projects-graphstory",
          title: 'GraphStory',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/GraphStory/";
            },},{id: "projects-graphilosophy",
          title: 'Graphilosophy',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Graphilosophy/";
            },},{id: "projects-guardchat",
          title: 'GuardChat',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/GuardChat/";
            },},{id: "projects-kidrisk",
          title: 'KidRisk',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/KidRisk/";
            },},{id: "projects-kingfisher",
          title: 'Kingfisher',
          description: "Fast Personalized Visual Autoregressive Generation",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Kingfisher/";
            },},{id: "projects-lhf",
          title: 'LHF',
          description: "Coming soon",
          section: "Projects",handler: () => {
              window.location.href = "/projects/LHF/";
            },},{id: "projects-location-privacy-protection",
          title: 'Location Privacy Protection',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/LocationPrivacyProtection/";
            },},{id: "projects-lookup-forensics",
          title: 'Lookup Forensics',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/LookupForensics/";
            },},{id: "projects-mmecon-vnnews",
          title: 'MMEcon-VNNews',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/MMEcon-VNNews/";
            },},{id: "projects-mmquiz",
          title: 'MMQuiz',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/MMQuiz/";
            },},{id: "projects-magic-eyes",
          title: 'Magic Eyes',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/MagicEyes/";
            },},{id: "projects-maskdiff",
          title: 'MaskDiff',
          description: "Modeling mask distribution with diffusion models for few-shot instance segmentation",
          section: "Projects",handler: () => {
              window.location.href = "/projects/MaskDiff/";
            },},{id: "projects-medrt-sfseg",
          title: 'MedRT-SFSeg',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/MedRT-SFSeg/";
            },},{id: "projects-mobile-email-secure",
          title: 'Mobile Email Secure',
          description: "Rijndael and Elliptic Curve Cryptography (ECC) are applied to develop a mobile application for encrypting emails",
          section: "Projects",handler: () => {
              window.location.href = "/projects/MobileEmailSecure/";
            },},{id: "projects-mobile-visual-search",
          title: 'Mobile Visual Search',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/MobileVisualSearch/";
            },},{id: "projects-mythragen",
          title: 'MythraGen',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/MythraGen/";
            },},{id: "projects-nanonet",
          title: 'NanoNet',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/NanoNet/";
            },},{id: "projects-nearbypatchcl",
          title: 'NearbyPatchCL',
          description: "Self-supervised patch-level classification in WSIs using nearby patch contrast",
          section: "Projects",handler: () => {
              window.location.href = "/projects/NearbyPatchCL/";
            },},{id: "projects-omniscribble",
          title: 'OmniScribble',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/OmniScribble/";
            },},{id: "projects-openforensics",
          title: 'OpenForensics',
          description: "Large-scale dataset for multi-face forgery segmentation in-the-wild",
          section: "Projects",handler: () => {
              window.location.href = "/projects/OpenForensics/";
            },},{id: "projects-pandora",
          title: 'PANDORA',
          description: "Pixel-wise attention dissolution and latent guidance for zero-shot object removal",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Pandora/";
            },},{id: "projects-physmirror",
          title: 'PhysMirror',
          description: "Physics-Aware Mirror Object Generation",
          section: "Projects",handler: () => {
              window.location.href = "/projects/PhysMirror/";
            },},{id: "projects-physplan",
          title: 'PhysPlan',
          description: "Physics-Aware Video Generation via Agentic Planning and Graph-Guided Optimization",
          section: "Projects",handler: () => {
              window.location.href = "/projects/PhysPlan/";
            },},{id: "projects-placeholder",
          title: 'Placeholder',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Placeholder1/";
            },},{id: "projects-placeholder",
          title: 'Placeholder',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Placeholder2/";
            },},{id: "projects-prefpaint",
          title: 'PrefPaint',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/PrefPaint/";
            },},{id: "projects-sesiv",
          title: 'SESIV',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/SESIV/";
            },},{id: "projects-savier",
          title: 'Savier',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Savier/";
            },},{id: "projects-scenecraft",
          title: 'SceneCraft',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/SceneCraft/";
            },},{id: "projects-seeme",
          title: 'SeeME',
          description: "Retrieval-augmented framework for imaginative animal art generation from ambiguous silhouettes",
          section: "Projects",handler: () => {
              window.location.href = "/projects/SeeME/";
            },},{id: "projects-shape2animal",
          title: 'Shape2Animal',
          description: "Creative animal generation from natural silhouettes",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Shape2Animal/";
            },},{id: "projects-showflow",
          title: 'ShowFlow',
          description: "From Robust Single Concept to Condition-Free Multi-Concept Generation",
          section: "Projects",handler: () => {
              window.location.href = "/projects/ShowFlow/";
            },},{id: "projects-sketchanimar",
          title: 'SketchANIMAR',
          description: "Fine-grained 3D animal model retrieval using hand-drawn sketch queries",
          section: "Projects",handler: () => {
              window.location.href = "/projects/SketchANIMAR/";
            },},{id: "projects-sketchbloom",
          title: 'SketchBloom',
          description: "Training-Free Vector Sketch Outpainting with Stroke-Level Style Control",
          section: "Projects",handler: () => {
              window.location.href = "/projects/SketchBloom/";
            },},{id: "projects-sketchdyn",
          title: 'SketchDyn',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/SketchDyn/";
            },},{id: "projects-sketchforge",
          title: 'SketchForge',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/SketchForge/";
            },},{id: "projects-spermatozoa-tracking",
          title: 'Spermatozoa Tracking',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/SpermatozoaTracking/";
            },},{id: "projects-synthlab",
          title: 'SynthLab',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/SynthLab/";
            },},{id: "projects-tmp-aodai",
          title: 'TMP-AoDai',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/TMP-AoDai/";
            },},{id: "projects-taleforge",
          title: 'TaleForge',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/TaleForge/";
            },},{id: "projects-textanimar",
          title: 'TextANIMAR',
          description: "Natural language-based fine-grained retrieval for 3D animal models",
          section: "Projects",handler: () => {
              window.location.href = "/projects/TextANIMAR/";
            },},{id: "projects-token-fusion",
          title: 'Token Fusion',
          description: "Multi-level CLS token fusion for contrastive learning in endoscopy image classification",
          section: "Projects",handler: () => {
              window.location.href = "/projects/TokenFusion/";
            },},{id: "projects-traffic-anomaly-detection",
          title: 'Traffic Anomaly Detection',
          description: "Anomaly detection in highway surveillance cameras",
          section: "Projects",handler: () => {
              window.location.href = "/projects/TrafficAnomalyDetection/";
            },},{id: "projects-traffic-flow-detection",
          title: 'Traffic Flow Detection',
          description: "Vehicle flow detection and counting",
          section: "Projects",handler: () => {
              window.location.href = "/projects/TrafficFlowDetection/";
            },},{id: "projects-vg-cap",
          title: 'VG-Cap',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/VG-Cap/";
            },},{id: "projects-vides",
          title: 'VIDES',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/VIDES/";
            },},{id: "projects-vnculturevqa",
          title: 'VNCultureVQA',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/VNCultureVQA/";
            },},{id: "projects-semi-supervised-video-instance-segmentation",
          title: 'Semi-Supervised Video Instance Segmentation',
          description: "Semi-supervised video instance segmentation in CVPR DAVIS Challenge series",
          section: "Projects",handler: () => {
              window.location.href = "/projects/VOS/";
            },},{id: "projects-vehicle-re-identification",
          title: 'Vehicle Re-Identification',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/VehicleReId/";
            },},{id: "projects-vifa-council",
          title: 'ViFA-Council',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/ViFA-Council/";
            },},{id: "projects-video-mask-r-cnn",
          title: 'Video Mask R-CNN',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/VideoMaskRCNN/";
            },},{id: "projects-video-object-annotation",
          title: 'Video Object Annotation',
          description: "Interactive video object mask annotation",
          section: "Projects",handler: () => {
              window.location.href = "/projects/VideoObjectAnnotation/";
            },},{id: "projects-video-saliency-detection",
          title: 'Video Saliency Detection',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/VideoSaliency/";
            },},{id: "projects-video-self-annotation",
          title: 'Video Self-Annotation',
          description: "Video object interactive self-annotation",
          section: "Projects",handler: () => {
              window.location.href = "/projects/VideoSelfAnnotation/";
            },},{id: "projects-vietfashion",
          title: 'VietFashion',
          description: "A new benchmark for sketch–text composed image retrieval centered on the Áo Dài, a traditional Vietnamese garment.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/VietFashion/";
            },},{id: "projects-in-place-virtual-jogging",
          title: 'In-Place Virtual Jogging',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/VirtualJogging/";
            },},{id: "projects-vofocd",
          title: 'VoFoCD',
          description: "Laryngeal image dataset for vocal fold classification and endoscopic analysis",
          section: "Projects",handler: () => {
              window.location.href = "/projects/VoFoCD/";
            },},{id: "projects-ekyc-df",
          title: 'eKYC-DF',
          description: "Large-scale deepfake dataset for identity-proofing and liveness detection systems",
          section: "Projects",handler: () => {
              window.location.href = "/projects/eKYC-DF/";
            },},{id: "projects-icontra",
          title: 'iCONTRA',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/iCONTRA/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6C%74%6E%67%68%69%61@%66%69%74.%68%63%6D%75%73.%65%64%75.%76%6E", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=n8ZQzx8AAAAJ", "_blank");
        },
      },{
        id: 'social-dblp',
        title: 'DBLP',
        section: 'Socials',
        handler: () => {
          window.open("https://dblp.org/pid/00/11111.html", "_blank");
        },
      },{
        id: 'social-researchgate',
        title: 'ResearchGate',
        section: 'Socials',
        handler: () => {
          window.open("https://www.researchgate.net/profile/Trung-Nghia_Le/", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/ltnghia", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/trung-nghia-le-9801255b", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
