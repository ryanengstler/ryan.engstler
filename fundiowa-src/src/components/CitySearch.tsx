import { useMemo, useState } from "react";
import { CITIES, COUNTIES } from "../data/load";
import { QUICK_CITIES } from "../data/catalog";
import { norm } from "../lib/format";

type Props = {
  selected: string;
  onChoose: (name: string) => void;
};

export function CitySearch({ selected, onChoose }: Props) {
  const [query, setQuery] = useState("");
  const q = norm(query);
  const suggestions = useMemo(() => {
    if (!q) return [];
    const starts = CITIES.filter((c) => norm(c.name).startsWith(q));
    const contains = CITIES.filter((c) => !norm(c.name).startsWith(q) && norm(c.name).includes(q));
    return [...starts, ...contains].slice(0, 8);
  }, [q]);

  const choose = (name: string) => {
    onChoose(name);
    setQuery("");
  };

  return (
    <div className="search-row">
      <label htmlFor="city-search">Search all 939 Iowa cities</label>
      <input
        id="city-search"
        value={query}
        placeholder="Type a city name, such as Maxwell"
        autoComplete="off"
        onChange={(e) => {
          const v = e.target.value;
          setQuery(v);
          const exact = CITIES.find((c) => norm(c.name) === norm(v));
          if (exact && norm(v)) onChoose(exact.name);
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" && suggestions.length > 0) {
            e.preventDefault();
            choose(suggestions[0].name);
          }
        }}
      />
      {suggestions.length > 0 ? (
        <div className="suggest" role="listbox" aria-label="City suggestions">
          {suggestions.map((c) => (
            <button key={c.name} type="button" className="chip" onClick={() => choose(c.name)}>
              {c.name} ({COUNTIES[c.county].name})
            </button>
          ))}
        </div>
      ) : null}
      {q && suggestions.length === 0 ? <p className="muted">No Iowa city matches that search. Try another spelling.</p> : null}
      <div className="chips">
        {QUICK_CITIES.map((name) => (
          <button key={name} type="button" className={"quick" + (name === selected ? " active" : "")} onClick={() => choose(name)}>
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}
