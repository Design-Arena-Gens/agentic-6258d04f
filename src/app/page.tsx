type TimelineItem = {
  time: string;
  title: string;
  segment: string;
  description: string;
  highlights: string[];
  tips?: string[];
};

const timeline: TimelineItem[] = [
  {
    time: "07:30",
    title: "Breakfast: Dim Sum Ritual",
    segment: "Morning",
    description:
      "Start the day like a local with traditional Cantonese yum cha at Panxi Restaurant inside picturesque Lychee Bay, surrounded by Lingnan gardens.",
    highlights: [
      "Order classic har gow, siu mai, and steamed rice noodle rolls fresh off the carts",
      "Walk the lakeside paths to watch morning tai chi and dragon boat practice"
    ],
    tips: [
      "Arrive before 8:00 to beat the queue",
      "Bring cash or a card that supports UnionPay"
    ]
  },
  {
    time: "09:30",
    title: "Historic Xiguan Heritage Walk",
    segment: "Cultural Immersion",
    description:
      "Explore Shamian Island's colonial-era arcades and the pastel-toned architecture that reflects Guangzhou's trading past, then dive into the vibrant alleys of Liwan.",
    highlights: [
      "Photograph European-style consulates and banyan-lined promenades",
      "Visit the Our Lady of Lourdes Church courtyard",
      "Snack on double-skin milk pudding at Nanxin Milk Desserts"
    ],
    tips: [
      "If it's humid, grab a herbal tea from Wanglaoji",
      "Use bike sharing to move between Shamian and Liwan quickly"
    ]
  },
  {
    time: "12:30",
    title: "Lunch: Canton Tower Views",
    segment: "Panorama",
    description:
      "Head to Haixinsha and take the lift up Canton Tower for a sky-high lunch at the revolving restaurant or grab noodles at the riverside food hall below.",
    highlights: [
      "Soak in sweeping views of the Pearl River Delta",
      "Experience the world's highest horizontal ferris wheel with the Bubble Tram"
    ],
    tips: [
      "Reserve restaurant seats in advance for window tables",
      "Time your visit so you descend around 14:00, avoiding tour bus influx"
    ]
  },
  {
    time: "14:30",
    title: "Innovative Guangzhou Design Tour",
    segment: "Afternoon",
    description:
      "Walk across to the Guangzhou Opera House and Guangdong Museum to appreciate Zaha Hadid's fluid architecture alongside Lingnan-inspired exhibits.",
    highlights: [
      "Catch a quick docent-led tour inside Guangdong Museum (book online)",
      "Browse the Opera House foyer for pop-up art installations",
      "Pause at the Flower City Square fountains for a photo stop"
    ]
  },
  {
    time: "16:30",
    title: "Upstream Pearl River Cruise",
    segment: "Golden Hour",
    description:
      "Embark on a late-afternoon river cruise from Tianzi Pier to Zhujiang New Town to capture the skyline as the lights begin to glow.",
    highlights: [
      "Narrated tour covering Guangzhou's maritime history",
      "Deck seating for unobstructed shots of Liede Bridge and IFC Tower"
    ],
    tips: [
      "Book the 16:30 sailing for sunset hues by the time you return",
      "Bring a light jacket; the breeze strengthens on open water"
    ]
  },
  {
    time: "18:30",
    title: "Dinner: Huacheng Plaza Night Market",
    segment: "Evening Feast",
    description:
      "Dive into contemporary Guangzhou cuisine at Huacheng Plaza's gourmet street market, pairing classic dishes with modern twists.",
    highlights: [
      "Try charcoal-grilled oyster omelettes and claypot rice with lap cheong",
      "Explore craft coffee pop-ups and sugar-artist kiosks"
    ],
    tips: [
      "Use contactless payment apps like WeChat Pay or Alipay",
      "Ask vendors for '少辣' (less spicy) if you prefer milder heat"
    ]
  },
  {
    time: "20:00",
    title: "Nightlife: Zhujiang New Town Skyline Walk",
    segment: "Night Lights",
    description:
      "Cap the night with a stroll along the Pearl River boardwalk, sipping a seasonal bubble tea while watching the synchronized light show.",
    highlights: [
      "Catch the 20:30 LED light choreography on Canton Tower",
      "Pop into a rooftop bar at the Four Seasons for a final toast"
    ],
    tips: [
      "Metro Line 3 and APM Line run late for easy return to hotel",
      "If you fly out next morning, pre-book airport express tickets"
    ]
  }
];

const essentials = [
  {
    title: "Metro & Transport",
    items: [
      "Purchase a Yang Cheng Tong transit card at the airport or any metro station.",
      "Key metro lines today: Line 1 (Chen Clan to Huangsha), Line 6 (Canton Tower), Line 3 (Zhujiang New Town)."
    ]
  },
  {
    title: "Weather Check",
    items: [
      "Guangzhou is humid year-round; pack a breathable outfit, umbrella, and portable fan.",
      "Summer UV index rises quickly—use SPF 30+ and reapply after the river cruise."
    ]
  }
];

const souvenirs = [
  {
    title: "Take Home",
    items: [
      "Zhujiang Brewery craft beers in limited city-series packaging.",
      "Phoenix Dancong oolong tea from Fangcun Tea Market.",
      "Hand-painted Lingnan folding fans from Shangxiajiu Pedestrian Street."
    ]
  },
  {
    title: "Capture Memories",
    items: [
      "Photograph mirrored reflections at Flower City Square fountains just after dusk.",
      "Record the evening Canton Tower light sequence from the Pearl River boardwalk."
    ]
  }
];

export default function HomePage() {
  return (
    <main>
      <div className="container">
        <section className="hero">
          <span className="hero-badge">Guangzhou • 24 hours</span>
          <div className="hero-title">
            <h1>Guangzhou Day Trip Masterplan</h1>
            <p>
              Seamlessly blend Cantonese culinary rituals, Lingnan heritage, and skyline thrills with
              this curated hour-by-hour guide designed for first-time visitors who crave depth in a
              single day.
            </p>
          </div>
        </section>

        <section className="timeline">
          {timeline.map((item) => (
            <article key={item.time} className="timeline-block" data-time={item.time}>
              <div className="timeline-header">
                <h2>{item.title}</h2>
                <span>{item.segment}</span>
              </div>
              <div className="timeline-content">
                <p>{item.description}</p>
                <ul className="timeline-pointers">
                  {item.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
                {item.tips && (
                  <ul className="timeline-pointers">
                    {item.tips.map((tip) => (
                      <li key={tip}>{tip}</li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </section>

        <section className="notes">
          <h2>Logistics Snapshot</h2>
          <div className="split-grid">
            {essentials.map((group) => (
              <div key={group.title} className="column">
                <h3>{group.title}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="notes">
          <h2>Souvenir Radar</h2>
          <div className="split-grid">
            {souvenirs.map((group) => (
              <div key={group.title} className="column">
                <h3>{group.title}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="map">
          <iframe
            title="Guangzhou Day Trip Highlights"
            src="https://www.google.com/maps/d/embed?mid=1rxT1q9NNMDhLuI4C4u4pnA93BMiM8Xo&ehbc=2E312F"
            width="100%"
            height="480"
            loading="lazy"
            allowFullScreen
          />
        </section>
      </div>
    </main>
  );
}
