import type { Metadata } from "next";
import { Fragment } from "react";
import {
  buttonStates,
  buttonTypes,
  corePalettes,
  radiusTokens,
  semanticGroups,
  semanticTokens,
  spacingTokens,
  textStyles,
} from "@/data/foundations";

export const metadata: Metadata = {
  title: "Foundations",
  description:
    "Design tokens, named text styles, spacing, radius, and button states for the UIT Innovation showcase.",
};

const buttonLabels: Record<string, string> = {
  primary: "Primary",
  secondary: "Secondary",
  tertiary: "Tertiary",
  error: "Error",
  warning: "Warning",
};

const stateLabel = (state: string) => state.charAt(0).toUpperCase() + state.slice(1);

export default function FoundationsPage() {
  return (
    <>
      <section className="container page-head">
        <h1 className="heading-2">Foundations</h1>
        <p className="page-lead body-8">
          The tokens behind this site, under one theme: Warm Ivory. Use the theme button in the navigation bar to switch
          between light and dark. Every sample below is bound to its token, so it follows the change.
        </p>
      </section>

      <div className="container foundations-layout">
        <section className="foundations-section" aria-labelledby="core-colors-title">
          <hr className="rule" />
          <div className="foundations-subhead">
            <h2 className="heading-4" id="core-colors-title">
              Core Colors
            </h2>
            <p className="body-7">
              Raw palettes with no roles. Each palette runs from shade 00 to 1000, with 500 as the base hue. Soft borders
              and overlays use the Grayscale-Alpha tones.
            </p>
          </div>
          <div className="palette-list">
            {corePalettes.map((palette) => (
              <div className="palette-row" key={palette.name}>
                <h3 className="title-2">{palette.name}</h3>
                <div className="swatch-grid">
                  {palette.shades.map((shade) => (
                    <div className="swatch" key={shade}>
                      <div className="swatch-chip" style={{ background: `var(${palette.prefix}${shade})` }} />
                      <span className="swatch-name caption-5 mono">
                        {palette.name}/<wbr />
                        {shade}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="foundations-section" aria-labelledby="color-system-title">
          <hr className="rule" />
          <div className="foundations-subhead">
            <h2 className="heading-4" id="color-system-title">
              Color System
            </h2>
            <p className="body-7">
              Semantic roles for light and dark mode. Every value aliases a Core Color. Each label gives the light alias,
              then the dark alias.
            </p>
          </div>
          <div className="token-groups">
            {semanticGroups.map((group) => (
              <div className="token-group" key={group}>
                <h3 className="title-2">{group}</h3>
                <div className="token-list">
                  {semanticTokens
                    .filter((token) => token.group === group)
                    .map((token) => (
                      <div className="token-row" key={token.name}>
                        <span className="token-swatch" style={{ background: `var(${token.cssVar})` }} />
                        <div className="token-text">
                          <span className="token-name title-4">{token.name}</span>
                          <span className="token-alias caption-5 mono">
                            Light → {token.light} · Dark → {token.dark}
                          </span>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="foundations-section" aria-labelledby="spacing-title">
          <hr className="rule" />
          <div className="foundations-subhead">
            <h2 className="heading-4" id="spacing-title">
              Spacing
            </h2>
            <p className="body-7">
              Every padding, margin, and gap on the site uses one of these steps. Each bar is drawn at the width of its
              token.
            </p>
          </div>
          <div className="spacing-list">
            {spacingTokens.map((token) => (
              <div className="spacing-row" key={token.name}>
                <span className="caption-5 mono">{token.name}</span>
                <div>
                  <div className="spacing-bar" style={{ width: `var(${token.cssVar})` }} />
                </div>
                <span className="caption-5 mono">{token.value}px</span>
              </div>
            ))}
          </div>
        </section>

        <section className="foundations-section" aria-labelledby="radius-title">
          <hr className="rule" />
          <div className="foundations-subhead">
            <h2 className="heading-4" id="radius-title">
              Radius
            </h2>
            <p className="body-7">
              Tailwind radius steps only. Nested rule: inner radius = outer radius − gap, when the gap is under 32px and
              the result is over 2px. For example, a card at radius/24 with 16px padding holds buttons at radius/8.
            </p>
          </div>
          <div className="radius-grid">
            {radiusTokens.map((token) => (
              <div className="radius-item" key={token.name}>
                <div className="radius-square" style={{ borderRadius: `var(${token.cssVar})` }} />
                <span className="caption-5 mono">{token.name}</span>
                <span className="caption-5 mono text-tertiary">
                  {token.value === "full" ? "full" : `${token.value}px`}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="foundations-section" aria-labelledby="type-title">
          <hr className="rule" />
          <div className="foundations-subhead">
            <h2 className="heading-4" id="type-title">
              Text styles
            </h2>
            <p className="body-7">
              One sample line for each named style. Each label gives the style name, its scale step, and its size,
              line height, and weight. Sizes come from the scale only, with no italics and no weight above semibold.
            </p>
          </div>
          <div className="type-samples">
            {textStyles.map((style) => (
              <Fragment key={style.name}>
                <hr className="rule" />
                <div className="type-sample">
                  <p className="caption-5 mono text-tertiary">
                    {style.name} → {style.scale} · {style.spec}
                  </p>
                  <p className={style.className}>{style.sample}</p>
                </div>
              </Fragment>
            ))}
            <hr className="rule" />
          </div>
        </section>

        <section className="foundations-section" aria-labelledby="buttons-title">
          <hr className="rule" />
          <div className="foundations-subhead">
            <h2 className="heading-4" id="buttons-title">
              Buttons
            </h2>
            <p className="body-7">
              One button component with two properties. Type is Primary, Secondary, Tertiary, Error, or Warning. State
              is Default, Hover, Pressed, Focus, or Disabled. Focus adds a 2px outside ring, not a colour change alone.
            </p>
          </div>
          <div className="button-matrix">
            {buttonTypes.map((type) => (
              <div className="button-matrix-row" key={type}>
                <h3 className="title-2">{buttonLabels[type]}</h3>
                <div className="button-matrix-states">
                  {buttonStates.map((state) => {
                    const forced = state === "hover" || state === "pressed" || state === "focus";
                    return (
                      <div className="button-state" key={state}>
                        <button
                          type="button"
                          className={`button button--${type} button-sm`}
                          data-state={forced ? state : undefined}
                          disabled={state === "disabled"}
                          tabIndex={-1}
                        >
                          See the projects
                        </button>
                        <span className="caption-5 mono text-tertiary">{stateLabel(state)}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        <hr className="rule" />
      </div>
    </>
  );
}
