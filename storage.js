(function (global) {
  const React = global.React;
  const e = React.createElement;

  function mergeStyles() {
    return Object.assign({}, ...Array.from(arguments).filter(Boolean));
  }

  function getToneStyles(tone) {
    switch (tone) {
      case "success":
        return { color: "#7ef29a", border: "rgba(126,242,154,0.22)", background: "rgba(126,242,154,0.1)" };
      case "warning":
        return { color: "#ffbc57", border: "rgba(255,188,87,0.22)", background: "rgba(255,188,87,0.1)" };
      case "danger":
        return { color: "#ff7a59", border: "rgba(255,122,89,0.22)", background: "rgba(255,122,89,0.1)" };
      case "violet":
        return { color: "#8c82ff", border: "rgba(140,130,255,0.22)", background: "rgba(140,130,255,0.1)" };
      default:
        return { color: "#61a8ff", border: "rgba(97,168,255,0.22)", background: "rgba(97,168,255,0.1)" };
    }
  }

  function Button(props) {
    const tone = getToneStyles(props.tone);
    return e("button", {
      onClick: props.onClick,
      disabled: props.disabled,
      style: mergeStyles({
        padding: props.compact ? "10px 12px" : "12px 16px",
        borderRadius: 14,
        border: `1px solid ${tone.border}`,
        background: props.variant === "ghost"
          ? "rgba(13,19,26,0.88)"
          : `linear-gradient(180deg,${tone.background},rgba(10,15,21,0.98))`,
        color: "#f5f7fa",
        cursor: props.disabled ? "default" : "pointer",
        fontSize: 12,
        fontWeight: 700,
        fontFamily: "'Manrope',sans-serif",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.03)"
      }, props.style)
    }, props.children);
  }

  function Panel(props) {
    return e("div", {
      style: mergeStyles({
        padding: 18,
        borderRadius: 18,
        background: "linear-gradient(180deg,rgba(19,26,35,0.94),rgba(11,15,21,0.98))",
        border: "1px solid rgba(88,117,146,0.22)",
        boxShadow: "0 14px 40px rgba(0,0,0,0.34), inset 0 1px 0 rgba(255,255,255,0.03)",
        marginBottom: 16
      }, props.style)
    }, props.children);
  }

  function Card(props) {
    return e(Panel, props, props.children);
  }

  function SectionHeader(props) {
    return e("div", {
      style: mergeStyles({
        display: "flex",
        justifyContent: "space-between",
        alignItems: "baseline",
        gap: 12,
        marginBottom: 12
      }, props.style)
    },
      e("div", null,
        props.eyebrow && e("div", {
          style: {
            fontSize: 10,
            color: "#8b98a7",
            fontFamily: "'IBM Plex Mono',monospace",
            textTransform: "uppercase",
            letterSpacing: 1.6,
            marginBottom: 4
          }
        }, props.eyebrow),
        e("div", {
          style: {
            fontSize: 18,
            fontWeight: 700,
            fontFamily: "'Space Grotesk',sans-serif",
            color: "#f5f7fa"
          }
        }, props.title),
        props.subtitle && e("div", {
          style: {
            fontSize: 12,
            color: "#8b98a7",
            marginTop: 4,
            lineHeight: 1.5
          }
        }, props.subtitle)
      ),
      props.meta && e("div", {
        style: {
          fontSize: 10,
          color: "#8b98a7",
          fontFamily: "'IBM Plex Mono',monospace",
          textAlign: "right"
        }
      }, props.meta)
    );
  }

  function StatTile(props) {
    const tone = getToneStyles(props.tone);
    return e("div", {
      style: mergeStyles({
        padding: "12px 14px",
        borderRadius: 14,
        background: `linear-gradient(180deg,${tone.background},rgba(14,20,27,0.96))`,
        border: `1px solid ${tone.border}`,
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.03)"
      }, props.style)
    },
      e("div", {
        style: {
          fontSize: 10,
          color: "#8b98a7",
          fontFamily: "'IBM Plex Mono',monospace",
          textTransform: "uppercase",
          letterSpacing: 1.2,
          marginBottom: 6
        }
      }, props.label),
      e("div", {
        style: {
          fontSize: 22,
          fontWeight: 700,
          fontFamily: "'Space Grotesk',sans-serif",
          color: tone.color,
          lineHeight: 1
        }
      }, props.value),
      props.meta && e("div", {
        style: {
          fontSize: 11,
          color: "#8b98a7",
          marginTop: 6
        }
      }, props.meta)
    );
  }

  function ActionCard(props) {
    const tone = getToneStyles(props.tone);
    return e("button", {
      onClick: props.onClick,
      disabled: props.disabled,
      style: mergeStyles({
        width: "100%",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 12,
        padding: "14px 16px",
        borderRadius: 16,
        border: `1px solid ${tone.border}`,
        background: `linear-gradient(180deg,${tone.background},rgba(12,18,24,0.98))`,
        color: "#f5f7fa",
        cursor: props.disabled ? "default" : "pointer",
        textAlign: "left",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.03)"
      }, props.style)
    },
      e("div", null,
        e("div", {
          style: {
            fontSize: 13,
            fontWeight: 700,
            marginBottom: 4
          }
        }, props.title),
        props.body && e("div", {
          style: {
            fontSize: 11,
            color: "#8b98a7",
            lineHeight: 1.45
          }
        }, props.body)
      ),
      e("div", {
        style: {
          color: tone.color,
          fontSize: 11,
          fontWeight: 700,
          fontFamily: "'IBM Plex Mono',monospace",
          textTransform: "uppercase",
          letterSpacing: 1
        }
      }, props.cta || "Open")
    );
  }

  function ModalFrame(props) {
    return e("div", {
      style: mergeStyles({
        background: "linear-gradient(180deg,rgba(18,28,40,0.98),rgba(9,13,20,0.98))",
        border: "1px solid rgba(103,132,158,0.28)",
        borderRadius: 20,
        padding: 20,
        boxShadow: "0 20px 60px rgba(0,0,0,0.45)"
      }, props.style)
    }, props.children);
  }

  function MiniBarChart(props) {
    const data = props.data || [];
    const max = Math.max(1, ...data.map(point => point.value || 0));
    const tone = getToneStyles(props.tone);
    return e("div", {
      style: mergeStyles({
        display: "grid",
        gridTemplateColumns: `repeat(${Math.max(data.length, 1)},1fr)`,
        gap: 8,
        alignItems: "end",
        height: props.height || 76
      }, props.style)
    }, data.map(point => e("div", {
      key: point.label,
      style: {
        display: "flex",
        flexDirection: "column",
        justifyContent: "end",
        alignItems: "center",
        gap: 6
      }
    },
      e("div", {
        title: `${point.label}: ${point.value}`,
        style: {
          width: "100%",
          height: `${Math.max(8, ((point.value || 0) / max) * (props.height || 76))}px`,
          borderRadius: 999,
          background: `linear-gradient(180deg,${tone.color},rgba(12,18,24,0.98))`,
          border: `1px solid ${tone.border}`,
          boxShadow: `0 6px 18px ${tone.background}`
        }
      }),
      e("div", {
        style: {
          fontSize: 9,
          color: "#8b98a7",
          fontFamily: "'IBM Plex Mono',monospace",
          textTransform: "uppercase",
          letterSpacing: 0.8
        }
      }, point.label)
    )));
  }

  global.DailyDialDesign = {
    Button,
    Card,
    Panel,
    SectionHeader,
    StatTile,
    ActionCard,
    ModalFrame,
    MiniBarChart
  };
})(window);
