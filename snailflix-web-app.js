const {
  useState,
  useEffect,
  useRef
} = React;
const CATALOG_URL = "https://gist.githubusercontent.com/OfficialSkypo/b754ab6549e8d1f352f75249eb5887ac/raw/snailflix-catalog.json";
const CDN_BASE = window.SNAILFLIX_CDN || "https://cupido.snaily.games/cdn/snaily/snailflix";
const FALLBACK_DATA = {
  announcement: {
    active: true,
    title: "Whoops, something went wrong ...",
    author: "Snailflix",
    description: "We're having trouble playing Snailflix. Please make sure you're using the latest version and try again.",
    trailerId: "3aG7EA-YHzA",
    image: CDN_BASE + "/background.avif",
    metadata: {
      rating: ["12", "geweld", "angst"]
    }
  },
  categories: []
};
const PlayIcon = ({
  size = 24
}) => /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 24 24",
  width: size,
  height: size,
  fill: "currentColor"
}, /*#__PURE__*/React.createElement("path", {
  d: "M8 5v14l11-7z"
}));
const SearchIcon = ({
  size = 20
}) => /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 24 24",
  width: size,
  height: size,
  fill: "currentColor"
}, /*#__PURE__*/React.createElement("path", {
  d: "M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"
}));
const CloseIcon = ({
  size = 20
}) => /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 24 24",
  width: size,
  height: size,
  fill: "currentColor"
}, /*#__PURE__*/React.createElement("path", {
  d: "M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"
}));
const IntroPlayer = ({
  videoId,
  onComplete
}) => {
  useEffect(() => {
    const handleCheck = () => {
      if (document.hidden) onComplete();
    };
    document.addEventListener("visibilitychange", handleCheck);
    const timer = setTimeout(onComplete, 8000);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", handleCheck);
    };
  }, [onComplete]);
  return ReactDOM.createPortal( /*#__PURE__*/React.createElement("div", {
    className: "splash-screen",
    onClick: onComplete
  }, /*#__PURE__*/React.createElement("iframe", {
    width: "100%",
    height: "100%",
    src: `https://www.youtube.com/embed/${videoId}?autoplay=1&controls=0&modestbranding=1&rel=0&showinfo=0&iv_load_policy=3`,
    frameBorder: "0",
    allow: "autoplay",
    style: {
      pointerEvents: "none"
    }
  })), document.body);
};
const VideoPlayer = ({
  videoId,
  onClose,
  onVideoEnd
}) => {
  const playerRef = useRef(null);
  useEffect(() => {
    if (!window.YT) {
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      const firstScriptTag = document.getElementsByTagName("script")[0];
      firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
    }
    const createPlayer = () => {
      if (playerRef.current && playerRef.current.destroy) return;
      playerRef.current = new window.YT.Player("yt-player", {
        videoId: videoId,
        playerVars: {
          autoplay: 1,
          controls: 1,
          modestbranding: 1,
          rel: 0,
          iv_load_policy: 3,
          disablekb: 0,
          fs: 1,
          cc_load_policy: 1,
          hl: "en"
        },
        events: {
          onStateChange: event => {
            if (event.data === window.YT.PlayerState.ENDED) {
              onVideoEnd();
            }
          }
        }
      });
    };
    if (window.YT && window.YT.Player) createPlayer();else window.onYouTubeIframeAPIReady = createPlayer;
    return () => {
      if (playerRef.current && playerRef.current.destroy) {
        playerRef.current.destroy();
        playerRef.current = null;
      }
    };
  }, [videoId, onVideoEnd]);
  return ReactDOM.createPortal( /*#__PURE__*/React.createElement("div", {
    className: "video-overlay",
    style: {
      background: "black"
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "detail-close",
    onClick: onClose,
    style: {
      zIndex: 999999,
      position: "absolute",
      top: "30px",
      right: "30px"
    }
  }, /*#__PURE__*/React.createElement(CloseIcon, {
    size: 20
  })), /*#__PURE__*/React.createElement("div", {
    className: "player-wrapper",
    style: {
      pointerEvents: "auto"
    }
  }, /*#__PURE__*/React.createElement("div", {
    id: "yt-player",
    style: {
      width: "100%",
      height: "100%"
    }
  }))), document.body);
};
const Row = ({
  title,
  items,
  onSelect
}) => {
  const scrollRef = useRef(null);
  const scroll = direction => {
    if (scrollRef.current) {
      const amount = window.innerWidth > 800 ? 500 : 250;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -amount : amount,
        behavior: "smooth"
      });
    }
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "row"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row-header"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row-title"
  }, title)), /*#__PURE__*/React.createElement("div", {
    className: "row-content-wrapper"
  }, /*#__PURE__*/React.createElement("button", {
    className: "scroll-btn left",
    onClick: () => scroll("left")
  }, "\u2039"), /*#__PURE__*/React.createElement("div", {
    className: "row-posters",
    ref: scrollRef
  }, (items || []).map((item, i) => {
    if (!item) return null;
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      className: "poster",
      onClick: () => onSelect(item)
    }, /*#__PURE__*/React.createElement("img", {
      className: "poster-img",
      src: item.image,
      alt: item.title
    }), item.type === "series" && /*#__PURE__*/React.createElement("div", {
      className: "series-badge"
    }, "SERIES"));
  })), /*#__PURE__*/React.createElement("button", {
    className: "scroll-btn right",
    onClick: () => scroll("right")
  }, "\u203A")));
};
const DetailsView = ({
  item,
  onPlay,
  onClose
}) => {
  const isSeries = item.type === "series";
  const [showPreview, setShowPreview] = useState(false);
  const [fetchedAuthor, setFetchedAuthor] = useState(null);
  useEffect(() => {
    setShowPreview(false);
    let timer;
    if (item.trailerId) {
      timer = setTimeout(() => {
        setShowPreview(true);
      }, 3000);
    }
    return () => clearTimeout(timer);
  }, [item]);
  useEffect(() => {
    if (item.trailerId) {
      fetch(`https://noembed.com/embed?url=https://www.youtube.com/watch?v=${item.trailerId}`).then(res => res.json()).then(data => {
        if (data && data.author_name) setFetchedAuthor(data.author_name);
      }).catch(() => {});
    }
  }, [item.trailerId]);
  const getRatings = () => {
    if (!item.metadata || !item.metadata.rating) return [];
    return Array.isArray(item.metadata.rating) ? item.metadata.rating : [item.metadata.rating];
  };
  const ratings = getRatings();
  return ReactDOM.createPortal( /*#__PURE__*/React.createElement("div", {
    className: "detail-overlay"
  }, /*#__PURE__*/React.createElement("div", {
    className: "detail-hero"
  }, showPreview && item.trailerId ? /*#__PURE__*/React.createElement("div", {
    className: "detail-preview-container"
  }, /*#__PURE__*/React.createElement("iframe", {
    src: `https://www.youtube.com/embed/${item.trailerId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${item.trailerId}&modestbranding=1&showinfo=0&rel=0`,
    frameBorder: "0",
    allow: "autoplay"
  })) : /*#__PURE__*/React.createElement("img", {
    className: "detail-hero-img",
    src: item.image,
    alt: "hero"
  }), /*#__PURE__*/React.createElement("button", {
    className: "detail-close",
    onClick: onClose
  }, /*#__PURE__*/React.createElement(CloseIcon, {
    size: 20
  }))), /*#__PURE__*/React.createElement("div", {
    className: "detail-content"
  }, /*#__PURE__*/React.createElement("div", {
    className: "detail-title"
  }, item.title), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#94de29",
      fontWeight: "900",
      fontSize: "16px",
      marginBottom: "15px",
      textTransform: "uppercase",
      letterSpacing: "1px"
    }
  }, "By ", fetchedAuthor || item.author || "Unknown", " ", isSeries ? "• Series" : "• Film"), item.metadata && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "15px",
      marginBottom: "20px",
      flexWrap: "wrap"
    }
  }, ratings.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "5px"
    }
  }, ratings.map((rate, i) => /*#__PURE__*/React.createElement("img", {
    key: i,
    src: `${CDN_BASE}/kw/${rate}.png`,
    alt: rate,
    style: {
      height: "28px",
      width: "auto"
    }
  }))), item.metadata.duration && /*#__PURE__*/React.createElement("span", {
    style: {
      color: "#fff",
      fontSize: "14px",
      fontWeight: "bold"
    }
  }, item.metadata.duration), item.metadata.genres && /*#__PURE__*/React.createElement("span", {
    style: {
      color: "#bbb",
      fontSize: "14px"
    }
  }, item.metadata.genres.join(" • ")), item.metadata.language && /*#__PURE__*/React.createElement("span", {
    style: {
      border: "1px solid #777",
      padding: "2px 6px",
      fontSize: "12px",
      borderRadius: "3px",
      color: "#eee",
      textTransform: "uppercase"
    }
  }, item.metadata.language)), /*#__PURE__*/React.createElement("div", {
    className: "detail-desc"
  }, item.description || "This title is available to watch instantly."), !isSeries ? /*#__PURE__*/React.createElement("button", {
    className: "play-btn fusion-button button-flat button-xlarge button-default fusion-button-default-span",
    onClick: e => {
      e.stopPropagation();
      onPlay(item.id, item.title, null);
    }
  }, /*#__PURE__*/React.createElement(PlayIcon, {
    size: 24
  }), " PLAY NOW") : /*#__PURE__*/React.createElement("div", {
    className: "episode-list"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ep-header"
  }, "Episodes"), item.episodes && item.episodes.map((ep, idx) => /*#__PURE__*/React.createElement("div", {
    key: idx,
    className: "episode-item",
    onClick: e => {
      e.stopPropagation();
      onPlay(ep.id, `${item.title} - ${ep.title}`, {
        type: "series",
        seriesTitle: item.title,
        episodes: item.episodes,
        currentIndex: idx
      });
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "ep-number"
  }, idx + 1), /*#__PURE__*/React.createElement("span", {
    className: "ep-title"
  }, ep.title), /*#__PURE__*/React.createElement("span", {
    className: "ep-play"
  }, /*#__PURE__*/React.createElement(PlayIcon, {
    size: 20
  }))))))), document.body);
};
function App() {
  const [data, setData] = useState(null);
  const [appState, setAppState] = useState("loading");
  const [activeVideoId, setActiveVideoId] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);
  const [playContext, setPlayContext] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [isAppVisible, setIsAppVisible] = useState(true);
  const [fetchedHeroAuthor, setFetchedHeroAuthor] = useState(null);
  const hero = data?.announcement || FALLBACK_DATA.announcement;
  useEffect(() => {
    fetch(CATALOG_URL + "?t=" + Date.now()).then(res => res.json()).then(json => {
      setData(json);
      setAppState("home");
    }).catch(() => {
      setData(FALLBACK_DATA);
      setAppState("home");
    });
    const handleVis = () => setIsAppVisible(!document.hidden);
    document.addEventListener("visibilitychange", handleVis);
    return () => document.removeEventListener("visibilitychange", handleVis);
  }, []);
  useEffect(() => {
    if (hero?.trailerId) {
      fetch(`https://noembed.com/embed?url=https://www.youtube.com/watch?v=${hero.trailerId}`).then(res => res.json()).then(d => {
        if (d && d.author_name) setFetchedHeroAuthor(d.author_name);
      }).catch(() => {});
    }
  }, [hero?.trailerId]);
  const startPlayback = (id, title = "Unknown Title", context = null) => {
    setActiveVideoId(id);
    setPlayContext(context);
    setSelectedItem(null);
    if (appState !== "playing") setAppState("content_intro");
  };
  const handleVideoEnd = () => {
    if (playContext && playContext.type === "series") {
      const nextIdx = playContext.currentIndex + 1;
      if (playContext.episodes && playContext.episodes[nextIdx]) {
        const nextEp = playContext.episodes[nextIdx];
        const nextTitle = `${playContext.seriesTitle} - ${nextEp.title}`;
        startPlayback(nextEp.id, nextTitle, {
          ...playContext,
          currentIndex: nextIdx
        });
        return;
      }
    }
    setAppState("home");
    setActiveVideoId(null);
    setPlayContext(null);
  };
  const handleManualClose = () => {
    setAppState("home");
    setActiveVideoId(null);
    setPlayContext(null);
  };
  const filteredCategories = data?.categories ? data.categories.map(cat => ({
    ...cat,
    items: (cat.items || []).filter(item => item && (item.title || "").toLowerCase().includes(searchQuery.toLowerCase()))
  })).filter(cat => cat.items.length > 0) : [];
  if (appState === "loading") return null;
  if (appState === "app_intro") return /*#__PURE__*/React.createElement(IntroPlayer, {
    videoId: data?.introVideoId || "tm_sAJg5Y-8",
    onComplete: () => setAppState("home")
  });
  if (appState === "content_intro") return /*#__PURE__*/React.createElement(IntroPlayer, {
    videoId: data?.introVideoId || "tm_sAJg5Y-8",
    onComplete: () => setAppState("playing")
  });
  if (appState === "playing") return /*#__PURE__*/React.createElement(VideoPlayer, {
    videoId: activeVideoId,
    onClose: handleManualClose,
    onVideoEnd: handleVideoEnd
  });
  const getHeroRatings = () => {
    if (!hero.metadata || !hero.metadata.rating) return [];
    return Array.isArray(hero.metadata.rating) ? hero.metadata.rating : [hero.metadata.rating];
  };
  const heroRatings = getHeroRatings();
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "app-container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "header"
  }, /*#__PURE__*/React.createElement("img", {
    src: CDN_BASE + "/snailflix-logo.png",
    alt: "Snailflix",
    className: "logo-img"
  }), /*#__PURE__*/React.createElement("div", {
    className: "header-right"
  }, /*#__PURE__*/React.createElement("input", {
    className: `search-input ${showSearch ? "active" : ""}`,
    placeholder: "Search titles...",
    value: searchQuery,
    onChange: e => setSearchQuery(e.target.value)
  }), /*#__PURE__*/React.createElement("span", {
    className: "search-icon",
    onClick: () => setShowSearch(!showSearch)
  }, /*#__PURE__*/React.createElement(SearchIcon, {
    size: 24
  })))), /*#__PURE__*/React.createElement("div", {
    className: "hero"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hero-video-bg"
  }, isAppVisible && /*#__PURE__*/React.createElement("iframe", {
    src: `https://www.youtube.com/embed/${hero?.trailerId}?autoplay=1&controls=0&mute=1&loop=1&playlist=${hero?.trailerId}&modestbranding=1&showinfo=0&rel=0`,
    frameBorder: "0",
    allow: "autoplay; encrypted-media",
    style: {
      pointerEvents: "none"
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "hero-overlay-gradient"
  }), /*#__PURE__*/React.createElement("div", {
    className: "hero-content"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hero-title"
  }, hero?.title), /*#__PURE__*/React.createElement("div", {
    className: "hero-author"
  }, "By ", fetchedHeroAuthor || hero?.author || "Unknown"), heroRatings.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "6px",
      marginBottom: "15px"
    }
  }, heroRatings.map((rate, i) => /*#__PURE__*/React.createElement("img", {
    key: i,
    src: `${CDN_BASE}/kw/${rate}.png`,
    alt: rate,
    style: {
      height: "24px",
      width: "auto"
    }
  }))), /*#__PURE__*/React.createElement("div", {
    className: "hero-desc"
  }, hero?.description), /*#__PURE__*/React.createElement("button", {
    className: "play-btn fusion-button button-flat button-large button-default fusion-button-default-span",
    onClick: e => {
      e.stopPropagation();
      startPlayback(hero?.trailerId, hero?.title, null);
    }
  }, /*#__PURE__*/React.createElement(PlayIcon, {
    size: 20
  }), " Play"))), /*#__PURE__*/React.createElement("div", {
    className: "rows-container"
  }, filteredCategories.length > 0 ? filteredCategories.map((cat, idx) => /*#__PURE__*/React.createElement(Row, {
    key: idx,
    title: cat.title,
    items: cat.items || [],
    onSelect: setSelectedItem
  })) : (data?.categories || FALLBACK_DATA.categories).length === 0 ? null : /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "60px",
      textAlign: "center",
      color: "#aaa",
      fontSize: "20px",
      fontWeight: "bold"
    }
  }, "No titles found for \"", searchQuery, "\""))), selectedItem && /*#__PURE__*/React.createElement(DetailsView, {
    item: selectedItem,
    onPlay: startPlayback,
    onClose: () => setSelectedItem(null)
  }));
}
(function mountSnailflixWeb() {
  function tryMount() {
    if (typeof React === "undefined" || typeof ReactDOM === "undefined") return false;
    const rootElement = document.getElementById("snailflix-root");
    if (!rootElement) return false;
    ReactDOM.render(React.createElement(App), rootElement);
    return true;
  }
  if (tryMount()) return;
  let attempts = 0;
  const timer = setInterval(function () {
    attempts += 1;
    if (tryMount() || attempts > 80) clearInterval(timer);
  }, 150);
})();