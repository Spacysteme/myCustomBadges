import { ModalCloseButton, ModalProps, ModalRoot, ModalSize, openModal } from "@utils/modal";
import { React } from "@webpack/common";

import { settings } from "../settings";
import { FormValues, PositionProps, Rarity } from "../types";
import { RARITIES, RARITY_ICON, RARITY_LABEL, T } from "./constants";
import {
    addBadge,
    fileToDataUrl,
    moveBadge,
    normalizeLink,
    parseBadges,
    removeBadge,
    toggleHidden,
    updateBadge
} from "./storage";

function PositionControls({ onBefore, onAfter, disableBefore, disableAfter }: PositionProps) {
    return (
        <div className="vc-gcb-field">
            <span className="vc-gcb-label">{T.position}</span>
            <div className="vc-gcb-row">
                <button type="button" className="vc-gcb-btn" disabled={disableBefore} onClick={onBefore}>← {T.before}</button>
                <button type="button" className="vc-gcb-btn" disabled={disableAfter} onClick={onAfter}>{T.after} →</button>
            </div>
        </div>
    );
}

function RarityPill({ rarity }: { rarity: Rarity; }) {
    return (
        <span className="vc-gcb-pill" data-rarity={rarity}>
            <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" dangerouslySetInnerHTML={{ __html: RARITY_ICON[rarity] }} />
            <span>{RARITY_LABEL[rarity]}</span>
        </span>
    );
}

function Hero({ eyebrow, name, img, rarity }: { eyebrow: string; name: string; img?: string; rarity?: Rarity; }) {
    const [broken, setBroken] = React.useState(false);
    React.useEffect(() => setBroken(false), [img]);

    return (
        <div className="vc-gcb-hero">
            <div className="vc-gcb-preview">
                {img && !broken
                    ? <img src={img} alt="" onError={() => setBroken(true)} />
                    : <span className="vc-gcb-preview-empty">?</span>}
            </div>
            <div className="vc-gcb-meta">
                <span className="vc-gcb-eyebrow">{eyebrow}</span>
                {rarity && (
                    <>
                        <span className="vc-gcb-dot" aria-hidden="true" />
                        <RarityPill rarity={rarity} />
                    </>
                )}
            </div>
            <h3 className="vc-gcb-hero-name">{name || "…"}</h3>
        </div>
    );
}

function BadgeForm({ initial, mode, onSubmit, onDelete, hidden, onToggleHidden, position }: {
    initial?: FormValues;
    mode: "new" | "edit";
    onSubmit(values: FormValues): void;
    onDelete?(): void;
    hidden?: boolean;
    onToggleHidden?(): void;
    position?: PositionProps;
}) {
    const [name, setName] = React.useState(initial?.name ?? "");
    const [link, setLink] = React.useState(initial?.link ?? "");
    const [icon, setIcon] = React.useState(initial?.icon ?? "");
    const [rarity, setRarity] = React.useState<Rarity | undefined>(initial?.rarity);
    const [error, setError] = React.useState<string | null>(null);
    const [broken, setBroken] = React.useState(false);
    const [confirmDelete, setConfirmDelete] = React.useState(false);
    const fileRef = React.useRef<HTMLInputElement>(null);

    React.useEffect(() => setBroken(false), [icon]);

    const normalized = normalizeLink(link);
    const linkInvalid = link.trim() !== "" && !normalized;
    const isData = icon.startsWith("data:");
    const canSubmit = name.trim() !== "" && icon !== "" && !linkInvalid && !broken;

    async function onFile(e: { target: HTMLInputElement; }) {
        const file = e.target.files?.[0];
        e.target.value = "";
        if (!file) return;
        try {
            setIcon(await fileToDataUrl(file));
            setError(null);
        } catch {
            setError(T.unreadable);
        }
    }

    function submit() {
        if (!canSubmit) return;
        onSubmit({ name: name.trim(), link: normalized, icon, rarity });
        if (mode === "new") {
            setName("");
            setLink("");
            setIcon("");
            setRarity(undefined);
        }
    }

    return (
        <>
            <Hero eyebrow={mode === "new" ? T.newBadge : T.customBadge} name={name || (mode === "new" ? T.newBadge : "")} img={icon} rarity={rarity} />

            <div className="vc-gcb-card">
                <div className="vc-gcb-field">
                    <label className="vc-gcb-label">{T.name}</label>
                    <input
                        className="vc-gcb-input"
                        value={name}
                        maxLength={40}
                        placeholder={T.namePlaceholder}
                        onChange={e => setName(e.target.value)}
                    />
                </div>

                <div className="vc-gcb-field">
                    <label className="vc-gcb-label">{T.link}</label>
                    <input
                        className="vc-gcb-input"
                        value={link}
                        placeholder={T.linkPlaceholder}
                        data-invalid={linkInvalid}
                        onChange={e => setLink(e.target.value)}
                    />
                    {linkInvalid && <span className="vc-gcb-error">{T.linkInvalid}</span>}
                </div>

                <div className="vc-gcb-field">
                    <label className="vc-gcb-label">{T.icon}</label>
                    <div className="vc-gcb-row">
                        <input
                            className="vc-gcb-input"
                            value={isData ? "" : icon}
                            placeholder={isData ? T.iconImported : T.iconPlaceholder}
                            onChange={e => setIcon(e.target.value.trim())}
                        />
                        <button type="button" className="vc-gcb-btn" onClick={() => fileRef.current?.click()}>
                            {T.importImage}
                        </button>
                        <input ref={fileRef} type="file" accept="image/*" hidden onChange={onFile} />
                    </div>
                    {(broken || error) && <span className="vc-gcb-error">{error ?? T.iconBroken}</span>}
                </div>

                <div className="vc-gcb-field">
                    <label className="vc-gcb-label">{T.rarity}</label>
                    <div className="vc-gcb-row">
                        <button
                            type="button"
                            className="vc-gcb-chip"
                            data-selected={!rarity}
                            aria-pressed={!rarity}
                            onClick={() => setRarity(undefined)}
                        >
                            {T.rarityNone}
                        </button>
                        {RARITIES.map(r => (
                            <button
                                key={r}
                                type="button"
                                className="vc-gcb-chip"
                                data-selected={rarity === r}
                                aria-pressed={rarity === r}
                                onClick={() => setRarity(r)}
                            >
                                <RarityPill rarity={r} />
                            </button>
                        ))}
                    </div>
                </div>

                {position && <PositionControls {...position} />}

                <div className="vc-gcb-row vc-gcb-actions">
                    <button type="button" className="vc-gcb-btn vc-gcb-btn-primary" disabled={!canSubmit} onClick={submit}>
                        {mode === "new" ? T.add : T.save}
                    </button>
                    {onToggleHidden && (
                        <button type="button" className="vc-gcb-btn" onClick={onToggleHidden}>
                            {hidden ? T.unhideBadge : T.hideBadge}
                        </button>
                    )}
                    {onDelete && (
                        <button
                            type="button"
                            className="vc-gcb-btn vc-gcb-btn-danger"
                            onClick={() => (confirmDelete ? onDelete() : setConfirmDelete(true))}
                            onBlur={() => setConfirmDelete(false)}
                        >
                            {confirmDelete ? T.confirmDelete : T.delete}
                        </button>
                    )}
                </div>
            </div>
        </>
    );
}

function BadgePanel({ modalProps, initialId }: { modalProps: ModalProps; initialId?: string; }) {
    const s = settings.use(["badgesData"]);
    const badges = React.useMemo(() => parseBadges(s.badgesData), [s.badgesData]);

    const [selected, setSelected] = React.useState<string>(initialId ?? "new");
    const [dragId, setDragId] = React.useState<string | null>(null);
    const [overId, setOverId] = React.useState<string | null>(null);

    const active = selected === "new" ? undefined : badges.find(b => b.id === selected);
    const activeIndex = active ? badges.findIndex(b => b.id === active.id) : -1;

    const position: PositionProps | undefined = active && {
        onBefore: () => moveBadge(active.id, badges[activeIndex - 1]?.id),
        onAfter: () => moveBadge(active.id, badges[activeIndex + 1]?.id),
        disableBefore: activeIndex <= 0,
        disableAfter: activeIndex >= badges.length - 1
    };

    return (
        <ModalRoot {...modalProps} size={ModalSize.LARGE}>
            <div className="vc-gcb-body">
                <aside className="vc-gcb-side">
                    <div>
                        <h2 className="vc-gcb-title">{T.panelTitle}</h2>
                        <p className="vc-gcb-sub">{T.panelSub}</p>
                    </div>

                    <div className="vc-gcb-grid">
                        {badges.map(b => (
                            <button
                                key={b.id}
                                type="button"
                                className="vc-gcb-tile"
                                title={b.name}
                                draggable
                                data-selected={selected === b.id}
                                data-hidden={!!b.hidden}
                                data-over={overId === b.id && dragId !== b.id}
                                onClick={() => setSelected(b.id)}
                                onDragStart={ev => {
                                    setDragId(b.id);
                                    ev.dataTransfer.effectAllowed = "move";
                                    ev.dataTransfer.setData("text/plain", b.id);
                                }}
                                onDragOver={ev => { ev.preventDefault(); setOverId(b.id); }}
                                onDragLeave={() => setOverId(id => (id === b.id ? null : id))}
                                onDrop={ev => {
                                    ev.preventDefault();
                                    if (dragId) moveBadge(dragId, b.id);
                                    setDragId(null);
                                    setOverId(null);
                                }}
                                onDragEnd={() => { setDragId(null); setOverId(null); }}
                            >
                                <img src={b.icon} alt="" draggable={false} />
                            </button>
                        ))}
                    </div>

                    <div className="vc-gcb-section">{T.addSection}</div>
                    <div className="vc-gcb-grid">
                        <button
                            type="button"
                            className="vc-gcb-tile vc-gcb-tile-add"
                            title={T.addTile}
                            data-selected={!active}
                            onClick={() => setSelected("new")}
                        >
                            +
                        </button>
                    </div>

                    <p className="vc-gcb-sub vc-gcb-foot">{T.localOnly}</p>
                </aside>

                <section className="vc-gcb-main">
                    <div className="vc-gcb-close"><ModalCloseButton onClick={modalProps.onClose} /></div>

                    {!active && (
                        <BadgeForm
                            key="new"
                            mode="new"
                            onSubmit={values => setSelected(addBadge(values))}
                        />
                    )}

                    {active && (
                        <BadgeForm
                            key={active.id}
                            mode="edit"
                            initial={{ name: active.name, link: active.link, icon: active.icon, rarity: active.rarity }}
                            hidden={active.hidden}
                            onToggleHidden={() => toggleHidden(active.id)}
                            position={position}
                            onSubmit={values => updateBadge(active.id, values)}
                            onDelete={() => {
                                removeBadge(active.id);
                                setSelected("new");
                            }}
                        />
                    )}
                </section>
            </div>
        </ModalRoot>
    );
}

export function openBadgePanel(initialId?: string) {
    openModal(props => <BadgePanel modalProps={props} initialId={initialId} />);
}
