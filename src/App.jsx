import { useState, useEffect, useCallback } from "react";

// ─── DB マッピング（頭文字 → Notion DB ID）─────────────────────────────────
const DB_MAP = {
  あ: "2788b900-6adc-81c1-ba51-000bd04cb0dd",
  い: "2788b900-6adc-81c1-ba51-000bd04cb0dd",
  う: "2788b900-6adc-81c1-ba51-000bd04cb0dd",
  え: "2788b900-6adc-81c1-ba51-000bd04cb0dd",
  お: "2788b900-6adc-81c1-ba51-000bd04cb0dd",
  か: "2788b900-6adc-8131-bbe5-000b97870af7",
  き: "2788b900-6adc-8131-bbe5-000b97870af7",
  く: "2788b900-6adc-8131-bbe5-000b97870af7",
  け: "2788b900-6adc-8131-bbe5-000b97870af7",
  こ: "2788b900-6adc-8131-bbe5-000b97870af7",
  が: "2788b900-6adc-8131-bbe5-000b97870af7",
  ぎ: "2788b900-6adc-8131-bbe5-000b97870af7",
  ぐ: "2788b900-6adc-8131-bbe5-000b97870af7",
  げ: "2788b900-6adc-8131-bbe5-000b97870af7",
  ご: "2788b900-6adc-8131-bbe5-000b97870af7",
  さ: "2788b900-6adc-81c9-ae4b-000b2afa9f6c",
  し: "2788b900-6adc-81c9-ae4b-000b2afa9f6c",
  す: "2788b900-6adc-81c9-ae4b-000b2afa9f6c",
  せ: "2788b900-6adc-81c9-ae4b-000b2afa9f6c",
  そ: "2788b900-6adc-81c9-ae4b-000b2afa9f6c",
  ざ: "2788b900-6adc-81c9-ae4b-000b2afa9f6c",
  じ: "2788b900-6adc-81c9-ae4b-000b2afa9f6c",
  ず: "2788b900-6adc-81c9-ae4b-000b2afa9f6c",
  ぜ: "2788b900-6adc-81c9-ae4b-000b2afa9f6c",
  ぞ: "2788b900-6adc-81c9-ae4b-000b2afa9f6c",
  た: "2788b900-6adc-810e-98c7-000bc2625501",
  ち: "2788b900-6adc-810e-98c7-000bc2625501",
  つ: "2788b900-6adc-810e-98c7-000bc2625501",
  て: "2788b900-6adc-810e-98c7-000bc2625501",
  と: "2788b900-6adc-810e-98c7-000bc2625501",
  だ: "2788b900-6adc-810e-98c7-000bc2625501",
  ぢ: "2788b900-6adc-810e-98c7-000bc2625501",
  づ: "2788b900-6adc-810e-98c7-000bc2625501",
  で: "2788b900-6adc-810e-98c7-000bc2625501",
  ど: "2788b900-6adc-810e-98c7-000bc2625501",
  な: "2788b900-6adc-810e-98c7-000bc2625501",
  に: "2788b900-6adc-810e-98c7-000bc2625501",
  ぬ: "2788b900-6adc-810e-98c7-000bc2625501",
  ね: "2788b900-6adc-810e-98c7-000bc2625501",
  の: "2788b900-6adc-810e-98c7-000bc2625501",
  は: "2788b900-6adc-8194-9b09-000bbc2a6cc8",
  ひ: "2788b900-6adc-8194-9b09-000bbc2a6cc8",
  ふ: "2788b900-6adc-8194-9b09-000bbc2a6cc8",
  へ: "2788b900-6adc-8194-9b09-000bbc2a6cc8",
  ほ: "2788b900-6adc-8194-9b09-000bbc2a6cc8",
  ば: "2788b900-6adc-8194-9b09-000bbc2a6cc8",
  び: "2788b900-6adc-8194-9b09-000bbc2a6cc8",
  ぶ: "2788b900-6adc-8194-9b09-000bbc2a6cc8",
  べ: "2788b900-6adc-8194-9b09-000bbc2a6cc8",
  ぼ: "2788b900-6adc-8194-9b09-000bbc2a6cc8",
  ぱ: "2788b900-6adc-8194-9b09-000bbc2a6cc8",
  ぴ: "2788b900-6adc-8194-9b09-000bbc2a6cc8",
  ぷ: "2788b900-6adc-8194-9b09-000bbc2a6cc8",
  ぺ: "2788b900-6adc-8194-9b09-000bbc2a6cc8",
  ぽ: "2788b900-6adc-8194-9b09-000bbc2a6cc8",
  ま: "2788b900-6adc-8100-86cf-000b1b92d12b",
  み: "2788b900-6adc-8100-86cf-000b1b92d12b",
  む: "2788b900-6adc-8100-86cf-000b1b92d12b",
  め: "2788b900-6adc-8100-86cf-000b1b92d12b",
  も: "2788b900-6adc-8100-86cf-000b1b92d12b",
  や: "2788b900-6adc-8100-86cf-000b1b92d12b",
  ゆ: "2788b900-6adc-8100-86cf-000b1b92d12b",
  よ: "2788b900-6adc-8100-86cf-000b1b92d12b",
  ら: "2788b900-6adc-81f4-9143-000bd9845ec9",
  り: "2788b900-6adc-81f4-9143-000bd9845ec9",
  る: "2788b900-6adc-81f4-9143-000bd9845ec9",
  れ: "2788b900-6adc-81f4-9143-000bd9845ec9",
  ろ: "2788b900-6adc-81f4-9143-000bd9845ec9",
  わ: "2788b900-6adc-81f4-9143-000bd9845ec9",
  を: "2788b900-6adc-81f4-9143-000bd9845ec9",
  ん: "2788b900-6adc-81f4-9143-000bd9845ec9",
};

const DB_LABEL = {
  "2788b900-6adc-81c1-ba51-000bd04cb0dd": "あ行",
  "2788b900-6adc-8131-bbe5-000b97870af7": "か行",
  "2788b900-6adc-81c9-ae4b-000b2afa9f6c": "さ行",
  "2788b900-6adc-810e-98c7-000bc2625501": "た・な行",
  "2788b900-6adc-8194-9b09-000bbc2a6cc8": "は行",
  "2788b900-6adc-8100-86cf-000b1b92d12b": "ま・や行",
  "2788b900-6adc-81f4-9143-000bd9845ec9": "ら・わ行",
};

const ALL_DB_IDS = Object.values(DB_LABEL);
const NOTION_VERSION = "2022-06-28";

function hasKanjiOrAlphabet(str) {
  return /[\u4E00-\u9FFF\u3400-\u4DBF]|[A-Za-z]/.test(str);
}

// ひらがなに変換（カタカナ対応）
function toHiragana(str) {
  return str.replace(/[\u30A1-\u30F6]/g, (c) =>
    String.fromCharCode(c.charCodeAt(0) - 0x60)
  );
}

function getDbIdForKotoba(kotoba) {
  if (!kotoba) return null;
  const first = toHiragana(kotoba.trim())[0];
  return DB_MAP[first] || null;
}

// ─── Notion API helpers ──────────────────────────────────────────────────────
async function notionFetch(token, path, opts = {}) {
  const res = await fetch(`https://api.notion.com/v1${path}`, {
    ...opts,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "Notion-Version": NOTION_VERSION,
      ...(opts.headers || {}),
    },
  });
  return res.json();
}

async function searchDB(token, dbId, query) {
  return notionFetch(token, `/databases/${dbId}/query`, {
    method: "POST",
    body: JSON.stringify(
      query
        ? {
            filter: {
              or: [
                { property: "言葉", title: { contains: query } },
                { property: "意味", rich_text: { contains: query } },
              ],
            },
          }
        : {}
    ),
  });
}

// ─── Components ─────────────────────────────────────────────────────────────

function Toast({ msg, type, onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3000);
    return () => clearTimeout(t);
  }, [onClose]);
  return (
    <div
      style={{
        position: "fixed",
        bottom: 28,
        left: "50%",
        transform: "translateX(-50%)",
        padding: "10px 22px",
        borderRadius: 8,
        fontSize: 13,
        fontWeight: 500,
        color: "#fff",
        background: type === "success" ? "#1a7a4e" : "#c0392b",
        boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
        zIndex: 9999,
        whiteSpace: "nowrap",
      }}
    >
      {msg}
    </div>
  );
}

// ─── AddTab ──────────────────────────────────────────────────────────────────
function AddTab({ token, onToast }) {
  const [kotoba, setKotoba] = useState("");
  const [imi, setImi] = useState("");
  const [yomi, setYomi] = useState("");
  const [loading, setLoading] = useState(false);

  const dbId = getDbIdForKotoba(kotoba);
  const dbLabel = dbId ? DB_LABEL[dbId] : null;
  const needsYomi = hasKanjiOrAlphabet(kotoba);

  const handleSubmit = async () => {
    if (!token) return onToast("API Tokenを設定してください", "error");
    if (!kotoba.trim()) return onToast("「言葉」は必須です", "error");
    if (!dbId) return onToast("登録できない文字から始まっています", "error");
    if (needsYomi && !yomi.trim())
      return onToast("漢字・英字が含まれるため読み方を入力してください", "error");

    setLoading(true);
    const properties = {
      言葉: { title: [{ text: { content: kotoba.trim() } }] },
      意味: { rich_text: [{ text: { content: imi.trim() } }] },
      ...(needsYomi && yomi.trim()
        ? { "漢字または英字の読み方": { rich_text: [{ text: { content: yomi.trim() } }] } }
        : {}),
    };
    const data = await notionFetch(token, "/pages", {
      method: "POST",
      body: JSON.stringify({ parent: { database_id: dbId }, properties }),
    });
    setLoading(false);
    if (data.id) {
      onToast(`✓ 「${kotoba}」を${dbLabel}DBに追加しました`, "success");
      setKotoba(""); setImi(""); setYomi("");
    } else {
      onToast(`エラー: ${data.message || "不明なエラー"}`, "error");
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <Field label="言葉" required hint={dbLabel ? `→ ${dbLabel}DBに追加` : ""}>
        <input
          value={kotoba}
          onChange={(e) => { setKotoba(e.target.value); if (!hasKanjiOrAlphabet(e.target.value)) setYomi(""); }}
          placeholder=""
          style={input}
          autoFocus
        />
      </Field>

      <Field label="意味">
        <textarea
          value={imi}
          onChange={(e) => setImi(e.target.value)}
          placeholder=""
          rows={4}
          style={{ ...input, resize: "vertical" }}
        />
      </Field>

      <div style={{ overflow: "hidden", maxHeight: needsYomi ? 90 : 0, opacity: needsYomi ? 1 : 0, transition: "all .25s ease" }}>
        <Field label="漢字または英字の読み方" required={needsYomi} hint="漢字・英字がある場合に入力">
          <input
            value={yomi}
            onChange={(e) => setYomi(e.target.value)}
            placeholder="例：アイスクリーム"
            style={input}
          />
        </Field>
      </div>

      <button onClick={handleSubmit} disabled={loading} style={primaryBtn(loading)}>
        {loading ? "送信中…" : "Notionに追加"}
      </button>
    </div>
  );
}

// ─── SearchTab ───────────────────────────────────────────────────────────────
function SearchTab({ token, onToast }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [confirming, setConfirming] = useState(null);

  const handleSearch = useCallback(async () => {
    if (!token) return onToast("API Tokenを設定してください", "error");
    setLoading(true);
    setResults([]);
    const allResults = await Promise.all(
      Object.keys(DB_LABEL).map((dbId) => searchDB(token, dbId, query))
    );
    const pages = allResults.flatMap((r, i) =>
      (r.results || []).map((p) => ({ ...p, _dbId: Object.keys(DB_LABEL)[i] }))
    );
    setResults(pages);
    setLoading(false);
    if (pages.length === 0) onToast("該当なし", "error");
  }, [token, query, onToast]);

  // Enterキー検索
  const onKeyDown = (e) => { if (e.key === "Enter") handleSearch(); };

  const handleDelete = async (pageId) => {
    setDeletingId(pageId);
    const data = await notionFetch(token, `/pages/${pageId}`, {
      method: "PATCH",
      body: JSON.stringify({ archived: true }),
    });
    setDeletingId(null);
    setConfirming(null);
    if (data.id) {
      setResults((prev) => prev.filter((p) => p.id !== pageId));
      onToast("削除しました", "success");
    } else {
      onToast(`削除エラー: ${data.message || "不明"}`, "error");
    }
  };

  const getTitle = (p) =>
    p.properties?.言葉?.title?.[0]?.plain_text || "（無題）";
  const getImi = (p) =>
    p.properties?.意味?.rich_text?.[0]?.plain_text || "";
  const getYomi = (p) =>
    p.properties?.["漢字または英字の読み方"]?.rich_text?.[0]?.plain_text || "";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "flex", gap: 8 }}>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder="言葉・意味で検索（空欄で全件）"
          style={{ ...input, flex: 1 }}
        />
        <button onClick={handleSearch} disabled={loading} style={primaryBtn(loading)}>
          {loading ? "…" : "検索"}
        </button>
      </div>

      {results.length > 0 && (
        <div style={{ fontSize: 12, color: "#888" }}>{results.length}件見つかりました</div>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {results.map((p) => (
          <div
            key={p.id}
            style={{
              border: "1px solid #e5e5e1",
              borderRadius: 10,
              padding: "12px 14px",
              background: "#fafaf8",
              position: "relative",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <span style={{ fontSize: 15, fontWeight: 600, color: "#1a1a1a" }}>{getTitle(p)}</span>
                <span style={{ fontSize: 11, color: "#aaa", marginLeft: 8 }}>
                  {DB_LABEL[p._dbId]}
                </span>
                {getYomi(p) && (
                  <span style={{ fontSize: 12, color: "#888", marginLeft: 6 }}>
                    （{getYomi(p)}）
                  </span>
                )}
              </div>
              {confirming === p.id ? (
                <div style={{ display: "flex", gap: 6 }}>
                  <button
                    onClick={() => handleDelete(p.id)}
                    disabled={deletingId === p.id}
                    style={{ ...dangerBtn, fontSize: 12, padding: "3px 10px" }}
                  >
                    {deletingId === p.id ? "…" : "削除"}
                  </button>
                  <button
                    onClick={() => setConfirming(null)}
                    style={{ ...ghostBtn, fontSize: 12, padding: "3px 10px" }}
                  >
                    キャンセル
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setConfirming(p.id)}
                  style={{ ...ghostBtn, fontSize: 12, padding: "3px 10px", color: "#c0392b" }}
                >
                  削除
                </button>
              )}
            </div>
            {getImi(p) && (
              <div style={{ fontSize: 13, color: "#555", marginTop: 6, lineHeight: 1.6 }}>
                {getImi(p)}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Settings ────────────────────────────────────────────────────────────────
function SettingsPanel({ token, setToken }) {
  const [draft, setDraft] = useState(token);
  const [saved, setSaved] = useState(false);
  const save = () => {
    localStorage.setItem("notion_token", draft.trim());
    setToken(draft.trim());
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <p style={{ fontSize: 13, color: "#666", margin: 0 }}>
        Notion Integration Token を入力してください。
        <br />
        <span style={{ fontSize: 11, color: "#aaa" }}>
          ※ localStorageに保存されます。本番環境ではサーバー側で管理してください。
        </span>
      </p>
      <Field label="Notion API Token">
        <input
          type="password"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="secret_..."
          style={{ ...input, fontFamily: "monospace" }}
        />
      </Field>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <button onClick={save} style={primaryBtn(false)}>保存</button>
        {saved && <span style={{ fontSize: 12, color: "#1a7a4e" }}>✓ 保存しました</span>}
      </div>
    </div>
  );
}

// ─── Field wrapper ───────────────────────────────────────────────────────────
function Field({ label, required, hint, children }) {
  return (
    <div>
      <label style={{ fontSize: 13, color: "#555", display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
        {label}
        {required && <span style={{ color: "#e55", fontSize: 11 }}>必須</span>}
        {hint && <span style={{ fontSize: 11, color: "#bbb" }}>{hint}</span>}
      </label>
      {children}
    </div>
  );
}

// ─── Styles ──────────────────────────────────────────────────────────────────
const input = {
  width: "100%",
  padding: "9px 12px",
  fontSize: 14,
  border: "1px solid #e0e0db",
  borderRadius: 8,
  outline: "none",
  boxSizing: "border-box",
  fontFamily: "'Noto Sans JP', 'Hiragino Sans', sans-serif",
  background: "#fff",
  color: "#1a1a1a",
};
const primaryBtn = (disabled) => ({
  padding: "9px 22px",
  fontSize: 14,
  fontWeight: 500,
  border: "none",
  borderRadius: 8,
  background: disabled ? "#ccc" : "#1a1a1a",
  color: "#fff",
  cursor: disabled ? "not-allowed" : "pointer",
  whiteSpace: "nowrap",
});
const dangerBtn = {
  padding: "6px 14px", fontSize: 13, fontWeight: 500,
  border: "none", borderRadius: 6, background: "#c0392b", color: "#fff", cursor: "pointer",
};
const ghostBtn = {
  padding: "6px 14px", fontSize: 13,
  border: "1px solid #ddd", borderRadius: 6, background: "transparent", cursor: "pointer", color: "#555",
};

// ─── App ─────────────────────────────────────────────────────────────────────
const TABS = ["追加", "検索・削除", "設定"];

export default function App() {
  const [token, setToken] = useState(() => localStorage.getItem("notion_token") || "");
  const [tab, setTab] = useState(0);
  const [toast, setToast] = useState(null);

  const onToast = useCallback((msg, type) => setToast({ msg, type }), []);

  return (
    <div style={{
      minHeight: "100vh",
      background: "#f5f5f0",
      display: "flex",
      alignItems: "flex-start",
      justifyContent: "center",
      padding: "40px 16px",
      fontFamily: "'Noto Sans JP', 'Hiragino Sans', sans-serif",
    }}>
      <div style={{ width: "100%", maxWidth: 540 }}>
        {/* Header */}
        <div style={{ marginBottom: 24 }}>
          <p style={{ fontSize: 11, letterSpacing: "0.12em", color: "#aaa", textTransform: "uppercase", margin: "0 0 4px" }}>
            「ル」メモ DB
          </p>
          <h1 style={{ fontSize: 24, fontWeight: 700, margin: 0, color: "#1a1a1a" }}>
            言葉を記録する
          </h1>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 4, marginBottom: 24 }}>
          {TABS.map((t, i) => (
            <button
              key={t}
              onClick={() => setTab(i)}
              style={{
                padding: "7px 18px",
                fontSize: 13,
                fontWeight: tab === i ? 600 : 400,
                border: "none",
                borderRadius: 8,
                background: tab === i ? "#1a1a1a" : "transparent",
                color: tab === i ? "#fff" : "#888",
                cursor: "pointer",
              }}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Panel */}
        <div style={{
          background: "#fff",
          borderRadius: 14,
          padding: "24px 24px",
          boxShadow: "0 1px 4px rgba(0,0,0,0.07)",
        }}>
          {tab === 0 && <AddTab token={token} onToast={onToast} />}
          {tab === 1 && <SearchTab token={token} onToast={onToast} />}
          {tab === 2 && <SettingsPanel token={token} setToken={setToken} />}
        </div>
      </div>

      {toast && (
        <Toast msg={toast.msg} type={toast.type} onClose={() => setToast(null)} />
      )}
    </div>
  );
}
