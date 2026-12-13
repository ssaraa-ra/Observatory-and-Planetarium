// React zgjedh pamjen. CSS shfaq kornizen perkatese te imazhit.
function startTour() {
  const h = React.createElement;
  const { useState, useRef, useEffect } = React;
  const exhibits = [
    {
      name: "Telescope",
      title: "The main telescope",
      number: "14 in",
      metric: "Mirror diameter",
      copy: "Look around the telescope from twelve angles. Try its three positions and see how the tube points higher into the sky.",
      control: "Telescope tilt",
      unit: "°",
      max: 80,
    },
    {
      name: "Dome",
      title: "The observing dome",
      number: "6 m",
      metric: "Dome diameter",
      copy: "Explore the telescope dome from every side. Compare the roof closed, halfway open and fully open.",
      control: "Roof opening",
      unit: "%",
      max: 100,
    },
    {
      name: "Planetarium",
      title: "A sky indoors",
      number: "9 m",
      metric: "Projection dome diameter",
      copy: "Look inside the planetarium from twelve angles. Switch on the guide and follow the stars of the Big Dipper above the seats.",
      control: "Big Dipper guide",
    },
  ];
  function Scene({ index }) {
    const item = exhibits[index];
    const [frame, setFrame] = useState(0);
    const [position, setPosition] = useState(1);
    const [zoom, setZoom] = useState(1);
    const [expanded, setExpanded] = useState(false);
    const drag = useRef(null);
    const dialog = useRef(null);
    const wrap = (n) => ((n % 12) + 12) % 12;
    const rotate = (direction) => setFrame((f) => wrap(f + direction));
    useEffect(() => {
      if (expanded) dialog.current.showModal();
      else if (dialog.current.open) dialog.current.close();
    }, [expanded]);
    function reset() {
      setFrame(0);
      setZoom(1);
    }
    function begin(e) {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      drag.current = { x: e.clientX, frame };
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    function move(e) {
      if (!drag.current) return;
      const distance = e.clientX - drag.current.x;
      setFrame(wrap(drag.current.frame - Math.round(distance / 25)));
    }
    const end = () => {
      drag.current = null;
    };
    function view(full) {
      const row = (position * 100) / (index === 2 ? 1 : 2);
      return h(
        "div",
        { className: "viewer" },
        h("div", {
          className: "still still-" + index,
          "aria-hidden": true,
          style: {
            backgroundPosition: (frame * 100) / 11 + "% " + row + "%",
            transform: "scale(" + zoom + ")",
          },
        }),
        h("div", {
          className: "spin-area",
          role: "group",
          tabIndex: 0,
          "aria-label":
            item.name + ". Drag sideways or use the left and right arrow keys.",
          onPointerDown: begin,
          onPointerMove: move,
          onPointerUp: end,
          onPointerCancel: end,
          onLostPointerCapture: end,
          onKeyDown: (e) => {
            if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
              e.preventDefault();
              rotate(e.key === "ArrowLeft" ? -1 : 1);
            }
          },
        }),
        h("span", { className: "viewer-tag" }, "360° IMAGE VIEW"),
        h(
          "span",
          { className: "frame-readout" },
          String(frame + 1).padStart(2, "0") + " / 12",
        ),
        h(
          "button",
          {
            className: "expand",
            type: "button",
            "aria-label": full ? "Close expanded view" : "Expand view",
            onClick: () => setExpanded(!full),
          },
          full ? "×" : "⛶",
        ),
        h(
          "div",
          { className: "tools" },
          h(
            "button",
            {
              type: "button",
              "aria-label": "Rotate left",
              onClick: () => rotate(-1),
            },
            "←",
          ),
          h(
            "button",
            {
              type: "button",
              "aria-label": "Rotate right",
              onClick: () => rotate(1),
            },
            "→",
          ),
          h(
            "button",
            {
              type: "button",
              "aria-label": "Zoom out",
              disabled: zoom <= 0.7,
              onClick: () => setZoom((z) => Math.max(0.7, z - 0.15)),
            },
            "−",
          ),
          h(
            "button",
            {
              type: "button",
              "aria-label": "Zoom in",
              disabled: zoom >= 1.85,
              onClick: () => setZoom((z) => Math.min(1.85, z + 0.15)),
            },
            "+",
          ),
          h(
            "button",
            { type: "button", "aria-label": "Reset view", onClick: reset },
            "↺",
          ),
        ),
        h("span", { className: "drag-hint" }, "Drag sideways to rotate"),
      );
    }
    const control =
      index === 2
        ? h(
            "label",
            { className: "switch" },
            h("input", {
              type: "checkbox",
              checked: position === 1,
              onChange: (e) => setPosition(Number(e.target.checked)),
            }),
            item.control,
          )
        : h(
            "label",
            { className: "slider" },
            item.control,
            h("output", null, (position * item.max) / 2 + item.unit),
            h("input", {
              type: "range",
              min: 0,
              max: 2,
              step: 1,
              value: position,
              "aria-label": item.control,
              "aria-valuetext": (position * item.max) / 2 + item.unit,
              onChange: (e) => setPosition(Number(e.target.value)),
            }),
          );
    return h(
      "div",
      { className: "exhibit" },
      expanded
        ? h("div", { className: "viewer", "aria-hidden": true })
        : view(false),
      h(
        "div",
        { className: "notes" },
        h("div", { className: "kicker" }, "Exhibit 0" + (index + 1) + " / 03"),
        h("h2", null, item.title),
        h("p", null, item.copy),
        h(
          "div",
          { className: "metric" },
          h("b", null, item.number),
          item.metric,
        ),
        control,
        index !== 2
          ? h("p", { className: "preset-note" }, "3 preset positions")
          : null,
      ),
      h(
        "dialog",
        {
          className: "spin-dialog",
          ref: dialog,
          "aria-label": item.name + " expanded view",
          onCancel: () => setExpanded(false),
          onClose: () => setExpanded(false),
        },
        expanded ? view(true) : null,
      ),
    );
  }
  function Tour() {
    const [selected, setSelected] = useState(0);
    return h(
      React.Fragment,
      null,
      h(
        "div",
        {
          className: "choices",
          role: "group",
          "aria-label": "Choose an exhibit",
        },
        ...exhibits.map((item, i) =>
          h(
            "button",
            {
              key: item.name,
              type: "button",
              "aria-pressed": i === selected,
              onClick: () => setSelected(i),
            },
            item.name,
          ),
        ),
      ),
      h(Scene, { key: selected, index: selected }),
    );
  }
  const root = ReactDOM.createRoot(document.getElementById("tour"));
  root.render(h(Tour));
}
startTour();
