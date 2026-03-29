import React from 'react';
import Button from '../../components/Button/Button';
import './Pricing.css';

const Pricing = () => {
  const monthlyPlans = [
    {
      pill: '26.9% OF USERS',
      pillColor: 'gray',
      name: 'STARTER',
      price: '$3.99',
      interval: '/mo',
      apps: '15 apps/month',
      cycle: '0–10 apps per cycle',
      cost: 'Cost to Finch: ~$0.60',
      margin: '~85% margin',
      quote: '"I\'m applying to a few targeted roles this semester."',
      highlight: false
    },
    {
      pill: 'LARGEST SEGMENT',
      pillColor: 'orange',
      name: 'CORE',
      price: '$6.99',
      interval: '/mo',
      apps: '40 apps/month',
      cycle: '10–50 apps per cycle',
      cost: 'Cost to Finch: ~$1.60',
      margin: '~77% margin',
      quote: '"I\'m actively recruiting — applying every week."',
      highlight: true
    },
    {
      pill: '17.3% OF USERS',
      pillColor: 'gray',
      name: 'PRO',
      price: '$9.99',
      interval: '/mo',
      apps: '75 apps/month',
      cycle: '50–75 apps per cycle',
      cost: 'Cost to Finch: ~$3.00',
      margin: '~70% margin',
      quote: '"I\'m going hard this recruiting season."',
      highlight: false
    },
    {
      pill: 'SURVEY SWEET SPOT',
      pillColor: 'orange',
      name: 'MAX',
      price: '$12.99',
      interval: '/mo',
      apps: '120 apps/month',
      cycle: '75–100+ apps per cycle',
      cost: 'Cost to Finch: ~$4.80',
      margin: '~63% margin',
      quote: '"I\'m applying to everything competitive this semester."',
      highlight: false
    }
  ];

  const bundlePlans = [
    {
      name: 'TRIAL',
      price: '$1.99',
      interval: '',
      apps: '5 applications',
      cost: 'Cost to Finch: ~$0.20',
      margin: '~90% margin',
      quote: '"Let me try it before I commit."'
    },
    {
      name: 'STANDARD',
      price: '$4.99',
      interval: '',
      apps: '20 applications',
      cost: 'Cost to Finch: ~$0.80',
      margin: '~84% margin',
      quote: '"I have a specific list — don\'t need a subscription."'
    },
    {
      name: 'PLUS',
      price: '$8.99',
      interval: '',
      apps: '50 applications',
      cost: 'Cost to Finch: ~$2.00',
      margin: '~78% margin',
      quote: '"One big push — no ongoing commitment."'
    }
  ];

  return (
    <section id="pricing" className="pricing-section">
      <div className="container">
        
        <div className="pricing-category">
          <div className="pricing-eyebrow">PRIMARY &mdash; MONTHLY SUBSCRIPTIONS (SEMESTER-BASED RECRUITING CYCLE)</div>
          
          <div className="pricing-grid monthly-grid">
            {monthlyPlans.map((plan, index) => (
              <div key={index} className={`pricing-card ${plan.highlight ? 'highlight' : ''}`}>
                <div className="card-top">
                  {plan.pill && (
                    <span className={`plan-pill ${plan.pillColor}`}>{plan.pill}</span>
                  )}
                  <h3 className="plan-name">{plan.name}</h3>
                  <div className="plan-price-row">
                    <span className="price-val">{plan.price}</span>
                    <span className="price-interval">{plan.interval}</span>
                  </div>
                  <div className="plan-apps">{plan.apps}</div>
                  <div className="plan-cycle">{plan.cycle}</div>
                </div>
                
                <div className="card-middle">
                  <div className="plan-cost">{plan.cost}</div>
                  <div className="plan-margin">{plan.margin}</div>
                  <div className="plan-quote">
                    <em>{plan.quote}</em>
                  </div>
                </div>

                <div className="card-bottom">
                  <Button variant="primary" className="w-full">Subscribe</Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="pricing-category mt-8">
          <div className="pricing-eyebrow">SECONDARY &mdash; ONE-TIME BUNDLES (CASUAL OR FIRST-TIME USERS)</div>
          
          <div className="pricing-grid bundle-grid">
            {bundlePlans.map((plan, index) => (
              <div key={index} className="pricing-card">
                <div className="card-top">
                  <h3 className="plan-name">{plan.name}</h3>
                  <div className="plan-price-row">
                    <span className="price-val">{plan.price}</span>
                  </div>
                  <div className="plan-apps">{plan.apps}</div>
                </div>
                
                <div className="card-middle">
                  <div className="plan-cost">{plan.cost}</div>
                  <div className="plan-margin">{plan.margin}</div>
                  <div className="plan-quote">
                    <em>{plan.quote}</em>
                  </div>
                </div>

                <div className="card-bottom">
                  <Button variant="outline" className="w-full">Purchase</Button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Pricing;
