import { ChevronDown } from "lucide-react";

import { faqs } from "../../configs/constants";
import { toPlainText } from "../../utils/article.util";

const ArticleDetails = ({ article }) => (
  <div className="article-detail__content">
    <section>
      <h2>About this workflow</h2>
      <p className="article-detail__description">{toPlainText(article.description)}</p>
    </section>

    <section>
      <h2>Frequently asked questions</h2>
      <div className="article-faq">
        {faqs.map((item) => (
          <details key={item.question}>
            <summary>
              {item.question}
              <ChevronDown size={17} aria-hidden />
            </summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  </div>
);

export default ArticleDetails;
