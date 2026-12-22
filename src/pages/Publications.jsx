import { Link } from 'react-router-dom';
import Seo from '../components/Seo.jsx';
import LightboxButton from '../components/LightboxButton.jsx';

export default function Publications() {
  return (
    <>
      <Seo
        title="Research and Publications | Roshan Dharan"
        description="USC CSCI 544 BrainSwap research and published battery management work."
        path="/publications"
      />

      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <h2>Research and publications</h2>
              <p>
                Research on language models at USC and a published study of battery management.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <Link className="btn" to="/projects">
                Projects
              </Link>
              <a
                className="btn primary"
                href="https://milestoneresearch.in/JOURNALS/index.php/IJCLI/article/view/82"
                target="_blank"
                rel="noopener"
              >
                Open publication
              </a>
            </div>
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

          <hr className="sep" />

          <article className="card reveal">
            <h3>BrainSwap · USC CSCI 544 course research · Fall 2026</h3>
            <ul>
              <li>Our six-person team tested associative memory and spiking neurons in ten tasks across 334 training runs. We matched data, random seeds and training budgets for the main comparisons.</li>
              <li>On 20 Newsgroups, adding 64 learned Hopfield memory slots to the same decoder raised mean perplexity from 141.7 to 153.2 across three seeds. The separate standard transformer scored 134.6. Lower is better.</li>
              <li>Stored examples helped identify new intents without retraining, but showed no clear advantage over nearest-neighbor lookup. On long texts, recurrent networks with and without spikes both reduced GPU memory use.</li>
            </ul>
          </article>
        </div>
      </section>
    </>
  );
}
