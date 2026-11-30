"""Render a looping orbit around the section 4.3 von Mises diagram."""

from pathlib import Path

import matplotlib
import numpy as np
from PIL import Image

matplotlib.use("Agg")
import matplotlib.pyplot as plt

OUTPUT = (
    Path(__file__).resolve().parents[2]
    / "img/lecture_notes/metal_plasticity/flow_rule_loading_conditions_rotation.gif"
)
STRESS = "#2364af"
PLASTIC = "#c3462d"
SECTION = "#cd6919"
POINTS = {"P": (.3, -.2, 0), "Q": (1, 1, 0), "R": (0, 1, 0), "A": (1, 0, 0)}
STRESS_ARROWS = {"P": (-.25, .375, 0), "Q": (-.44, .44, 0), "R": (.0875, -.5, 0)}
PLASTIC_ARROWS = {"Q": (.26, .26, -.52), "A": (.52, -.26, -.26)}

theta = np.linspace(0, 2 * np.pi, 181)
cosine = np.cos(theta) / np.sqrt(3)
sine = np.sin(theta) / 3
# Deviatoric circle, with zero trace and normalized von Mises stress of one.
circle = np.column_stack((cosine + sine, -cosine + sine, -2 * sine))
section = circle + 2 * sine[:, None]


def render(azimuth):
    """Project the fixed geometry from one camera position."""
    sine_azimuth, cosine_azimuth = np.sin(azimuth), np.cos(azimuth)
    sine_elevation, cosine_elevation = np.sin(np.pi / 7), np.cos(np.pi / 7)
    projection = np.array([
        [-sine_azimuth, cosine_azimuth, 0],
        [-sine_elevation * cosine_azimuth, -sine_elevation * sine_azimuth, cosine_elevation],
    ])

    def project(coordinates):
        return np.asarray(coordinates) @ projection.T

    def arrow(start, end, color, *, dashed=False, width=1.8):
        ax.annotate("", xy=project(end), xytext=project(start), arrowprops={
            "arrowstyle": "-|>", "color": color, "lw": width,
            "linestyle": "--" if dashed else "-", "shrinkA": 0, "shrinkB": 0,
            "mutation_scale": 13,
        }, zorder=5)

    fig, ax = plt.subplots(figsize=(8, 6.4), dpi=100)
    fig.subplots_adjust(left=.03, right=.97, bottom=.14, top=.94)
    ax.set(xlim=(-2.45, 2.45), ylim=(-1.92, 2.25), aspect="equal")
    ax.axis("off")

    lower = project(circle - .9)
    upper = project(circle + 1.05)
    # Fill a projected cylinder without an opaque cap obscuring interior points.
    normal = (upper[0] - lower[0])[::-1] * [-1, 1]
    offsets = lower @ normal
    sides = [np.argmin(offsets), np.argmax(offsets)]
    outline = np.vstack((lower[sides], upper[sides[::-1]]))
    ax.fill(*outline.T, color="#e7edf1")
    for ring in (lower, upper):
        ax.fill(*ring.T, color="#e7edf1")
        ax.plot(*ring.T, color="#82939f", lw=1.15)
    ax.plot(*project(section).T, color=SECTION, lw=2)
    ax.plot(*project([[-1.05] * 3, [1.18] * 3]).T, color="#267957", ls=":", lw=1.5)

    for index, axis in enumerate(np.eye(3), start=1):
        arrow(np.zeros(3), 1.85 * axis, "#535a60", width=1)
        ax.text(*project(2.03 * axis), rf"$\sigma_{index}/\sigma^Y$",
                ha="center", va="center", fontsize=11)

    for directions, color in ((STRESS_ARROWS, STRESS), (PLASTIC_ARROWS, PLASTIC)):
        for name, direction in directions.items():
            start = np.array(POINTS[name])
            arrow(start, start + direction, color, dashed=color == PLASTIC)

    label_offsets = {"P": (-8, -12), "Q": (8, -12), "R": (8, 8), "A": (-8, 8)}
    for name, point in POINTS.items():
        position = project(point)
        ax.plot(*position, "o", ms=4, color="#222222", zorder=6)
        ax.annotate(rf"$\mathdefault{{{name}}}$", position,
                    xytext=label_offsets[name], textcoords="offset points",
                    ha="center", va="center", fontsize=12, zorder=7,
                    bbox={"fc": "white", "ec": "none", "alpha": .82, "pad": .7})

    fig.suptitle("von Mises yield surface", y=.974, fontsize=17)
    handles = [
        plt.Line2D([], [], color=SECTION, lw=2, label=r"$\sigma_3=0$ section"),
        plt.Line2D([], [], color=STRESS, lw=2, label=r"Stress increment $d\boldsymbol{\sigma}$"),
        plt.Line2D([], [], color=PLASTIC, lw=2, ls="--",
                   label=r"Plastic strain increment $d\boldsymbol{\varepsilon}^{pl}$"),
    ]
    fig.legend(handles=handles, loc="lower center", ncol=3, frameon=False,
               fontsize=11, bbox_to_anchor=(.5, .038))
    fig.canvas.draw()
    frame = Image.fromarray(np.asarray(fig.canvas.buffer_rgba())).convert("RGB")
    plt.close(fig)
    return frame


def main():
    angles = np.linspace(-np.pi / 6, 11 * np.pi / 6, 90, endpoint=False)
    frames = [render(angle) for angle in angles]
    palette = frames[0].quantize(colors=128)
    indexed = [frame.quantize(palette=palette, dither=Image.Dither.NONE) for frame in frames]
    indexed[0].save(OUTPUT, save_all=True, append_images=indexed[1:],
                    duration=90, loop=0, optimize=True)


if __name__ == "__main__":
    main()
