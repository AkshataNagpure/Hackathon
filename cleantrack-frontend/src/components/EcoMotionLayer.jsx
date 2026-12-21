import { useEffect } from "react";
import { Leaf, Recycle, Trash2, Truck } from "lucide-react";

const revealSelector = [
  "main > section",
  "main > article",
  "section",
  "article",
  ".card",
  ".stat-card",
  ".eco-stat-card",
  ".eco-resolution-card",
  ".eco-community-card",
  ".eco-reports-panel",
  ".eco-actions-panel",
  ".eco-home-step-card",
  ".eco-home-impact",
  ".eco-home-join",
  ".eco-auth-layout",
  ".auth-card",
  ".eco-empty-panel",
  ".eco-empty-state",
  ".eco-image-placeholder",
  ".alert",
  ".eco-action-link",
  "tbody > tr",
].join(",");

function EcoMotionLayer() {
  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return undefined;
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("eco-reveal-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px -24px 0px" },
    );

    const observeNode = (node) => {
      if (!(node instanceof Element)) {
        return;
      }

      if (node.matches(revealSelector)) {
        node.classList.add("eco-reveal");
        if (!node.classList.contains("eco-reveal-visible")) {
          revealObserver.observe(node);
        }
      }

      node.querySelectorAll(revealSelector).forEach((element) => {
        element.classList.add("eco-reveal");
        if (!element.classList.contains("eco-reveal-visible")) {
          revealObserver.observe(element);
        }
      });
    };

    document.querySelectorAll(revealSelector).forEach(observeNode);

    const contentObserver = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach(observeNode);
      });
    });

    contentObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      contentObserver.disconnect();
      revealObserver.disconnect();
    };
  }, []);

  return (
    <div className="eco-motion-atmosphere" aria-hidden="true">
      <span className="eco-motion-icon eco-motion-leaf"><Leaf /></span>
      <span className="eco-motion-icon eco-motion-recycle"><Recycle /></span>
      <span className="eco-motion-icon eco-motion-bin"><Trash2 /></span>
      <span className="eco-motion-icon eco-motion-truck"><Truck /></span>
    </div>
  );
}

export default EcoMotionLayer;
