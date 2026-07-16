<<<<<<< HEAD
import { RouteData } from "../../../../common/route-processing/types";
=======
import { useAtom } from "jotai";
>>>>>>> upstream/main
import { BuildImportForm } from "../../components/BuildImportForm";
import { GemEditForm } from "../../components/GemEditForm";
import { MAJOR_GODS, MINOR_GODS } from "../../data/pantheon-data";
import { SearchStringsEditor } from "../../components/SearchStringsEditor";
import { SplitRow } from "../../components/SplitRow";
import { buildDataSelector } from "../../state/build-data";
import { buildSettingsSelector } from "../../state/build-settings";
import { requiredGemsSelector } from "../../state/gem";
import { gemLinksSelector } from "../../state/gem-links";
import { pobCodeAtom } from "../../state/pob-code";
import { buildTreesSelector } from "../../state/tree/build-tree";
import { uniqueItemsSelector } from "../../state/unique-items";
import { formStyles } from "../../styles";
import styles from "./styles.module.css";
import classNames from "classnames";
<<<<<<< HEAD
import { FaExternalLinkAlt } from "react-icons/fa";
import { useRecoilState, useResetRecoilState } from "recoil";

function SectionHeader({ title }: { title: string }) {
  return <h2 className={classNames(styles.sectionHeader)}>{title}</h2>;
}

export default function BuildContainer() {
  const [buildData, setBuildData] = useRecoilState(buildDataSelector);
  const resetBuildData = useResetRecoilState(buildDataSelector);

  const [requiredGems, setRequiredGems] = useRecoilState(requiredGemsSelector);
  const resetRequiredGems = useResetRecoilState(requiredGemsSelector);

  const [, setBuildTrees] = useRecoilState(buildTreesSelector);
  const resetBuildTrees = useResetRecoilState(buildTreesSelector);

  const [, setGemLinks] = useRecoilState(gemLinksSelector);
  const resetGemLinks = useResetRecoilState(gemLinksSelector);

  const [, setPobCode] = useRecoilState(pobCodeAtom);
  const resetPobCode = useResetRecoilState(pobCodeAtom);
=======
import { RESET } from "jotai/utils";
import { gemProgressFamily } from "../../state/gem-progress";

export default function BuildContainer() {
  const [config, setConfig] = useAtom(configSelector);
  const [buildData, setBuildData] = useAtom(buildDataSelector);
  const [requiredGems, setRequiredGems] = useAtom(requiredGemsSelector);
  const [, setBuildTreesSelector] = useAtom(buildTreesSelector);
  const [, setGemLinks] = useAtom(gemLinksSelector);
  const [, setPobCode] = useAtom(pobCodeAtom);
  const [, clearGemProgress] = useAtom(gemProgressFamily.clear);
>>>>>>> upstream/main

  const [, setUniqueItems] = useRecoilState(uniqueItemsSelector);
  const resetUniqueItems = useResetRecoilState(uniqueItemsSelector);

  const [buildSettings, setBuildSettings] = useRecoilState(buildSettingsSelector);
  const resetBuildSettings = useResetRecoilState(buildSettingsSelector);

  return (
    <div className={classNames(styles.container)}>

      {/* ── BUILD IMPORT ────────────────────────────────────────────────── */}
      <SectionHeader title="Build Import" />
      <p className={classNames(styles.hint)}>
        Paste a Path of Building code or URL (pastebin, poe.ninja, pobb.in) to
        populate gems, uniques, skill tree, and character data.
      </p>
      <div className={classNames(formStyles.form)}>
        <BuildImportForm
          onSubmit={(pobData, pobCode) => {
            setBuildData(pobData.buildData);
            setRequiredGems(pobData.requiredGems);
<<<<<<< HEAD
            setBuildTrees(pobData.buildTrees);
=======
            clearGemProgress();
            setBuildTreesSelector(pobData.buildTrees);
>>>>>>> upstream/main
            setGemLinks(pobData.gemLinks);
            setPobCode(pobCode);
            setUniqueItems(pobData.uniqueItems);
            setBuildSettings({
              pantheonMajor: pobData.pantheonMajor,
              pantheonMinor: pobData.pantheonMinor,
            });
          }}
          onReset={() => {
<<<<<<< HEAD
            resetBuildData();
            resetRequiredGems();
            resetBuildTrees();
            resetGemLinks();
            resetPobCode();
            resetUniqueItems();
            resetBuildSettings();
=======
            setBuildData(RESET);
            setRequiredGems(RESET);
            clearGemProgress();
            setBuildTreesSelector(RESET);
            setGemLinks(RESET);
            setPobCode(RESET);
>>>>>>> upstream/main
          }}
        />
      </div>

      <hr className={classNames(styles.divider)} />
      {/* ── CHARACTER ─────────────────────────────────────────────────── */}
      <SectionHeader title="Character" />
      <p className={classNames(styles.hint)}>
        Class, bandit, and Pantheon imported from your Path of Building code.
        Override below if needed.
      </p>
      <div className={classNames(styles.infoForm)}>
        <SplitRow
          left={<div className={classNames(styles.infoLabel)}>Class</div>}
          right={
            <select
              className={classNames(styles.select)}
              value={buildData.characterClass}
              aria-label="Character class"
              onChange={(e) =>
                setBuildData({ ...buildData, characterClass: e.target.value })
              }
            >
              <option value="None">— None —</option>
              {["Marauder", "Witch", "Scion", "Ranger", "Duelist", "Shadow", "Templar"].map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          }
        />
        <SplitRow
          left={<div className={classNames(styles.infoLabel)}>Bandits</div>}
          right={
            <select
              className={classNames(styles.select)}
              value={buildData.bandit}
              aria-label="Bandit choice"
              onChange={(e) =>
                setBuildData({ ...buildData, bandit: e.target.value as RouteData.BuildData["bandit"] })
              }
            >
              <option value="None">Kill All</option>
              <option value="Oak">Oak</option>
              <option value="Kraityn">Kraityn</option>
              <option value="Alira">Alira</option>
            </select>
          }
        />
        <SplitRow
          left={<div className={classNames(styles.infoLabel)}>Major God</div>}
          right={
            <select
              className={classNames(styles.select)}
              value={buildSettings.pantheonMajor}
              aria-label="Major god"
              onChange={(e) =>
                setBuildSettings({ ...buildSettings, pantheonMajor: e.target.value })
              }
            >
              <option value="">— None —</option>
              {MAJOR_GODS.map((g) => (
                <option key={g.id} value={g.id}>{g.name}</option>
              ))}
            </select>
          }
        />
        {buildSettings.pantheonMajor && (
          <p className={classNames(styles.godEffect)}>
            {MAJOR_GODS.find((g) => g.id === buildSettings.pantheonMajor)?.effect}
          </p>
        )}
        <SplitRow
          left={<div className={classNames(styles.infoLabel)}>Minor God</div>}
          right={
            <select
              className={classNames(styles.select)}
              value={buildSettings.pantheonMinor}
              aria-label="Minor god"
              onChange={(e) =>
                setBuildSettings({ ...buildSettings, pantheonMinor: e.target.value })
              }
            >
              <option value="">— None —</option>
              {MINOR_GODS.map((g) => (
                <option key={g.id} value={g.id}>{g.name}</option>
              ))}
            </select>
          }
        />
        {buildSettings.pantheonMinor && (
          <p className={classNames(styles.godEffect)}>
            {MINOR_GODS.find((g) => g.id === buildSettings.pantheonMinor)?.effect}
          </p>
        )}
      </div>

      <hr className={classNames(styles.divider)} />
      {/* ── SEARCH STRINGS ────────────────────────────────────────────────── */}
      <SectionHeader title="Search Strings" />
      <p className={classNames(styles.hint)}>
        Item filter regex for stashing during the league. Saved strings appear
        in the sidebar while routing.
      </p>
      <div className={classNames(formStyles.form)}>
        <SearchStringsEditor />
      </div>

      <hr className={classNames(styles.divider)} />
      {/* ── FILTERS ───────────────────────────────────────────────────── */}
      <SectionHeader title="Item Filters" />
      <p className={classNames(styles.hint)}>
        Download or customise a loot filter for the league.
      </p>
      <div className={classNames(formStyles.groupLeft, styles.filterLinks)}>
        <a
          className={classNames(formStyles.formButton, styles.filterLink)}
          href="https://www.filterblade.xyz/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaExternalLinkAlt className="inlineIcon" />
          FilterBlade
        </a>
        <a
          className={classNames(formStyles.formButton, styles.filterLink)}
          href="https://www.pathofexile.com/item-filter/ladder/follower"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaExternalLinkAlt className="inlineIcon" />
          Popular Filters
        </a>
      </div>

      <hr className={classNames(styles.divider)} />
      {/* ── GEM PRIORITY ──────────────────────────────────────────────── */}
      <SectionHeader title="Gem Priority" />
      <p className={classNames(styles.hint)}>
        Reorder or remove gems. Add gems manually or import from PoB. Checked
        gems are marked as acquired and hidden from the Route.
      </p>
      <GemEditForm
        requiredGems={requiredGems}
        onUpdate={(updated) => setRequiredGems(updated)}
      />

    </div>
  );
}
