import { Link } from 'react-router-dom';
import Seo from '../components/Seo.jsx';
import LightboxButton from '../components/LightboxButton.jsx';

export default function Publications() {
  return (
    <>
      <Seo
        title="Research and Publications | Roshan Dharan"
        description="BrainSwap, a USC CSCI 544 study of language models, and published work on battery management."
        path="/publications"
      />

      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <h2>Research and publications</h2>
              <p>Course research at USC and published work on battery management.</p>
            </div>
            <Link className="btn" to="/projects">All projects</Link>
          </div>

          <article className="case-study reveal">
            <div className="case-study-media">
              <img src="/assets/brainswap.svg" alt="Mean perplexity increased from 141.7 without memory slots to 153.2 with 64 slots." />
            </div>
            <div className="case-study-copy">
              <span className="eyebrow">USC · CSCI 544 · Fall 2026 · Course research</span>
              <h3>BrainSwap</h3>
              <p>Can a language model predict the next word more accurately if it can look up learned memories? On 20 Newsgroups, adding 64 Hopfield memory slots made predictions worse. Perplexity rose by 8% across three random seeds.</p>
              <p>We compared two versions of the same decoder so that the memory slots were the only difference. A separate standard transformer scored 134.6. Lower perplexity means better predictions.</p>
            </div>
          </article>
          <div className="grid grid-2" style={{marginBlock: '24px'}}>
            <article className="card reveal">
              <h3>How we tested it</h3>
              <p>Our six-person team ran 334 training jobs across ten tasks in PyTorch. We recorded our predictions before running the experiments and matched the data, random seeds and training budgets for the main comparisons.</p>
              <p>For intent classification, we tested whether the model could recognize new categories from stored examples without retraining. It could, but we found no clear advantage over looking up the nearest examples directly.</p>
            </article>
            <article className="card reveal">
              <h3>What explained the memory savings?</h3>
              <p>On long texts, recurrent networks used less GPU memory than a transformer. To isolate the effect of spiking neurons, we tested a second network with the same architecture and continuous outputs.</p>
              <p>Both networks saved memory and updated predictions at a steady cost per word. Both also trained more slowly on long texts. The results point to recurrence as the source of the savings.</p>
            </article>
          </div>

          <div className="grid grid-2">
            <article className="card reveal" style={{ gridColumn: '1 / -1' }}>
              <LightboxButton
                className="media project"
                title="AI-Powered Battery Management System"
                desc="International Journal of Computational Learning & Intelligence • 2023"
                src="/assets/publication.png"
                imgAlt="AI-Powered Battery Management System cover"
                ariaLabel="Open preview for AI-Powered Battery Management System"
              />
              <h3>AI-Powered Battery Management System</h3>
              <div className="meta">International Journal of Computational Learning &amp; Intelligence • 2023</div>
              <p>
                Peer-reviewed publication on deep learning models for EV battery State of Charge (SoC) and State of
                Health (SoH) prediction across 5,000+ charging cycles, enabling adaptive eco-charging strategies.
              </p>
              <div className="cta-row" style={{ marginTop: '12px' }}>
                <a
                  className="btn primary"
                  href="https://milestoneresearch.in/JOURNALS/index.php/IJCLI/article/view/82"
                  target="_blank"
                  rel="noopener"
                >
                  View Publication
                </a>
              </div>
            </article>
          </div>

        </div>
      </section>
    </>
  );
}
