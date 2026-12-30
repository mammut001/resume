import { T } from "./Language";
import Water from "./Water";

/*
 * Kanjo's bundled sample report (ui/fixtures/sample.json in the app's repository), drawn as the map the apps open with.
 * The tile areas in kanjo.css are proportional to these costs.
 */
const TOP_AGENTS = [
  { name: "Claude Code", cost: 120.22 },
  { name: "Codex CLI", cost: 9.85 },
  { name: "Copilot CLI", cost: 5.15 },
  { name: "Grok CLI", cost: 4.76 },
];

const usd = (value: number) => `$${value.toFixed(2)}`;

export function TopProject() {
  return (
    <div className="kj-tile kj-tile-top">
      <Water level={0.51} amplitude={0.8} />
      <div>
        <p className="kj-tile-name">PocketTimer</p>
        <p className="kj-tile-cost">$139.98</p>
        <p className="kj-tile-note">
          <T en="49 sessions, 109.2M tokens" zh="49 个会话，109.2M token" />
        </p>
      </div>
      <ul className="kj-tile-agents">
        {TOP_AGENTS.map((agent) => (
          <li key={agent.name}>
            <span>{agent.name}</span>
            <span>{usd(agent.cost)}</span>
            <i style={{ width: `${(agent.cost / TOP_AGENTS[0].cost) * 100}%` }} aria-hidden="true" />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function OtherProjects() {
  return (
    <ul className="kj-map-rest">
      <li className="kj-tile" data-heat="4">
        <span className="kj-tile-name">meterkit</span>
        <span className="kj-tile-cost">$49.02</span>
      </li>
      <li className="kj-tile" data-heat="3">
        <span className="kj-tile-name">HabitGarden</span>
        <span className="kj-tile-cost">$31.18</span>
      </li>
      <li className="kj-tile" data-heat="2">
        <span className="kj-tile-name">weather-cli</span>
        <span className="kj-tile-cost">$25.14</span>
      </li>
      <li className="kj-tile kj-tile-small" data-heat="0">
        <span className="kj-tile-name">
          <T en="Not in any project" zh={<>不属于<wbr />任何项目</>} />
        </span>
        <span className="kj-tile-cost">$12.92</span>
      </li>
      <li className="kj-tile kj-tile-small" data-heat="1">
        <span className="kj-tile-name">infra-scripts</span>
        <span className="kj-tile-cost">$10.94</span>
      </li>
      <li className="kj-tile kj-tile-small" data-heat="1">
        <span className="kj-tile-name">
          <T en="3 more" zh="另外 3 个" />
        </span>
        <span className="kj-tile-cost">$6.80</span>
      </li>
    </ul>
  );
}
