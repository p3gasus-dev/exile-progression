import { useAtomValue } from "jotai";
import { gemLinksSelector } from "../../state/gem-links";
import { searchStringsSelector } from "../../state/search-strings";
import { urlTreesSelector } from "../../state/tree/url-tree";
import { sidebarExpandedAtom, treeExpandedAtom } from "../../state/sidebar";
import { interactiveStyles } from "../../styles";
import { GemLinkViewer } from "../GemLinkViewer";
import { SkillTreeViewer } from "../SkillTreeViewer";
import styles from "./styles.module.css";
import classNames from "classnames";
import { useMemo } from "react";
import React from "react";
import { FaLink, FaListUl } from "react-icons/fa";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { TbHierarchy } from "react-icons/tb";
<<<<<<< HEAD
import { toast } from "react-toastify";
import { useRecoilState, useRecoilValue } from "recoil";
import { useNavigate } from "react-router-dom";
=======
import flattenChildren from "react-keyed-flatten-children";
>>>>>>> upstream/main

export function Sidebar() {
  const [expand, setExpand] = useRecoilState(sidebarExpandedAtom);
  const isTreeExpanded = useRecoilValue(treeExpandedAtom);
  const [activeTab, setActiveTab] = React.useState<number>(0);
  const navigate = useNavigate();

  const sections = useSections();
  const searchStrings = useRecoilValue(searchStringsSelector);
  const hasSearch = searchStrings !== null && searchStrings.length > 0;
  const hasBuild = sections.length > 0 || hasSearch;

  return (
    <div className={classNames(styles.sidebar)}>
      {/* ── Regex text boxes — above the planner ── */}
      {expand && (
        <div className={classNames(styles.searchSection, isTreeExpanded && styles.searchSectionExpanded)}>
          {hasSearch
            ? searchStrings!.map((s, i) => (
                <input
                  key={i}
                  className={classNames(styles.searchInput)}
                  type="text"
                  readOnly
                  value={s.alias || s.text}
                  title={s.text}
                  onClick={() => {
                    navigator.clipboard.writeText(s.text);
                    toast.success("Copied to Clipboard");
                  }}
                />
              ))
            : <p className={classNames(styles.searchPlaceholder)}>No filter strings — add them in Build</p>
          }
        </div>
      )}

      {/* ── Planner: Tree / Gems tabs + toggle ── */}
      <Header
        expand={expand}
        sections={sections}
        onActiveTab={setActiveTab}
        onToggleExpand={setExpand}
      />
<<<<<<< HEAD

      {/* ── No build imported prompt ── */}
      {expand && !hasBuild && (
        <div className={classNames(styles.noBuild)}>
          <p className={classNames(styles.noBuildText)}>No build imported.</p>
          <button
            className={classNames(styles.noBuildLink, interactiveStyles.activeSecondary)}
            onClick={() => navigate("/build")}
          >
            Import a build →
          </button>
        </div>
      )}

      {/* ── Tree / Gems tabbed content ── */}
      {expand && sections.length > 0 && (
        <>
          <hr />
          <div className={classNames(styles.contents, styles.expand, isTreeExpanded && styles.contentsExpanded)}>
            {React.Children.toArray(
              sections.map((v, i) => (
                <>
                  {activeTab === -1 && i > 0 && <hr />}
                  <div
                    className={classNames(styles.content, {
                      [styles.hidden]: activeTab !== i && activeTab !== -1,
                    })}
                  >
                    {v.content}
                  </div>
                </>
              ))
            )}
          </div>
        </>
      )}
=======
      {expand && <hr />}
      <div
        className={classNames(styles.contents, {
          [styles.expand]: expand,
        })}
      >
        {flattenChildren(
          sections.map((v, i) => (
            <>
              {activeTab === -1 && i > 0 && <hr />}
              <div
                className={classNames(styles.content, {
                  [styles.hidden]: activeTab !== i && activeTab !== -1,
                })}
              >
                {v.content}
              </div>
            </>
          )),
        )}
      </div>
>>>>>>> upstream/main
    </div>
  );
}

interface Section {
  tab: React.ReactNode;
  content: React.ReactNode;
}

function useSections() {
<<<<<<< HEAD
  const { urlTrees } = useRecoilValue(urlTreesSelector);
  const gemLinks = useRecoilValue(gemLinksSelector);
=======
  const searchStrings = useAtomValue(searchStringsSelector);
  const urlTrees = useAtomValue(urlTreesSelector);
  const gemLinks = useAtomValue(gemLinksSelector);
>>>>>>> upstream/main

  return useMemo(() => {
    const sections: Section[] = [];

    if (urlTrees.length > 0) {
      sections.push({
        tab: (
          <>
            <TbHierarchy className={classNames("inlineIcon")} />
            Tree
          </>
        ),
        content: <SkillTreeViewer urlTrees={urlTrees} />,
      });
    }

    if (gemLinks.length > 0) {
      sections.push({
        tab: (
          <>
            <FaLink className={classNames("inlineIcon")} />
            Gems
          </>
        ),
        content: <GemLinkViewer gemLinks={gemLinks} />,
      });
    }

    return sections;
  }, [urlTrees, gemLinks]);
}

interface HeaderProps {
  expand: boolean;
  sections: Section[];
  onToggleExpand: (expand: boolean) => void;
  onActiveTab: (activeTab: number) => void;
}

function Header({ expand, sections, onToggleExpand, onActiveTab }: HeaderProps) {
  return (
    <div className={classNames(styles.header)}>
      {expand && sections.length > 0 && (
        <>
          {sections.map((v, i) => (
            <button
              key={i}
<<<<<<< HEAD
              className={classNames(styles.tab, interactiveStyles.activeSecondary)}
              onClick={() => onActiveTab(i)}
=======
              className={classNames(
                styles.tab,
                interactiveStyles.activeSecondary,
              )}
              onClick={() => {
                onActiveTab(i);
              }}
>>>>>>> upstream/main
            >
              {v.tab}
            </button>
          ))}
          <button
<<<<<<< HEAD
            className={classNames(styles.tab, styles.all, interactiveStyles.activeSecondary)}
            onClick={() => onActiveTab(-1)}
=======
            className={classNames(
              styles.tab,
              styles.all,
              interactiveStyles.activeSecondary,
            )}
            onClick={() => {
              onActiveTab(-1);
            }}
>>>>>>> upstream/main
          >
            <FaListUl className={classNames("inlineIcon")} />
            All
          </button>
        </>
      )}
      <button
        className={classNames(styles.toggle, interactiveStyles.activeSecondary)}
        onClick={() => onToggleExpand(!expand)}
      >
        {expand ? <FiChevronRight /> : <FiChevronLeft />}
      </button>
    </div>
  );
}
