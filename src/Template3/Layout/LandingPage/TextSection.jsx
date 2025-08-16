import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const TextSection = () => {
  const [expanded, setExpanded] = useState(false);
  const contentRef = useRef(null);
  const [maxHeight, setMaxHeight] = useState("100px"); // Initial collapsed height
  const [showFade, setShowFade] = useState(true);

  useEffect(() => {
    if (contentRef.current) {
      const fullHeight = contentRef.current.scrollHeight;
      // Set initial maxHeight to approximately 3 lines of text (100px)
      setMaxHeight(expanded ? `${fullHeight}px` : "100px");
      setShowFade(!expanded && fullHeight > 100);
    }
  }, [expanded]);

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-2xl shadow-lg border border-gray-100">
      <div className="space-y-6">
        <h1 className="text-2xl md:text-3xl font-bold text-green-600">
          <span className="inline-block mr-2">🥗</span> 
          Online Sports Nutrition and Natural Dietetics
        </h1>

        {/* Collapsible Content with gradient fade */}
        <div className="relative">
          <div
            className="overflow-hidden transition-all duration-500 ease-in-out"
            style={{ maxHeight }}
          >
            <div
              ref={contentRef}
              className="text-gray-700 space-y-4 text-base leading-relaxed"
            >
              <p>
                Chances are there wasn't collaboration, communication, and
                checkpoints, there wasn't a process agreed upon or specified with
                the granularity required. It's content strategy gone awry right
                from the start. Forswearing the use of Lorem Ipsum wouldn't have
                helped, won't help now. It's like saying you're a bad designer,
                use less bold text, don't use italics in every other paragraph.
                True enough, but that's not all that it takes to get things back
                on track.
              </p>

              <h2 className="text-lg font-bold text-gray-800">
                The villagers are out there with a vengeance to get that Frankenstein
              </h2>

              <p>
                You made all the required mock ups for commissioned layout, got
                all the approvals, built a tested code base or had them built, you
                decided on a content management system, got a license for it or
                adapted:
              </p>
              <ul className="list-disc list-inside mt-2 space-y-2 pl-5">
                <li>
                  The toppings you may choose for that TV dinner pizza slice
                  when you forgot to shop for foods, the paint you may slap on
                  your face to impress the new boss is your business.
                </li>
                <li>
                  But what about your daily bread? Design comps, layouts,
                  wireframes—will your clients accept that you go about things
                  the facile way?
                </li>
                <li>
                  Authorities in our business will tell in no uncertain terms
                  that Lorem Ipsum is that huge, huge no no to forswear forever.
                </li>
                <li>
                  Not so fast, I'd say, there are some redeeming factors in
                  favor of greeking text, as its use is merely the symptom of a
                  worse problem to take into consideration.
                </li>
                <li>Websites in professional use templating systems.</li>
                <li>
                  Commercial publishing platforms and content management systems
                  ensure that you can show different text, different data using
                  the same template.
                </li>
                <li>
                  When it's about controlling hundreds of articles, product
                  pages for web shops, or user profiles in social networks, all
                  of them potentially with different sizes, formats, rules for
                  differing elements things can break, designs agreed upon can
                  have unintended consequences and look much different than
                  expected.
                </li>
              </ul>
              <p className="mt-4">
                This is quite a problem to solve, but just doing without greeking
                text won't fix it. Using test items of real content and data in
                designs will help, but there's no guarantee that every oddity
                will be found and corrected. Do you want to be sure? Then a
                prototype or beta site with real content published from the real
                CMS is needed—but you're not going that far until you go through
                an initial design cycle.
              </p>
            </div>
          </div>
          {showFade && (
            <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-white to-transparent pointer-events-none" />
          )}
        </div>

        {/* Read More Button */}
        <div className="text-center md:text-left">
          <button
            onClick={() => setExpanded(!expanded)}
            className="mt-2 inline-flex items-center gap-2 text-green-600 font-semibold hover:text-green-700 transition-colors px-4 py-2 rounded-lg bg-green-50 hover:bg-green-100 border border-green-200"
          >
            {expanded ? (
              <>
                Read Less <ChevronUp size={18} className="mt-0.5" />
              </>
            ) : (
              <>
                Read More <ChevronDown size={18} className="mt-0.5" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default TextSection;