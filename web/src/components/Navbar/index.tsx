<<<<<<< HEAD
import { useClearGemProgress } from "../../state/gem-progress";
import { useClearRouteProgress } from "../../state/route-progress";
import { useClearCollapseProgress } from "../../state/section-collapse";
import { useClearVoidstoneProgress } from "../../state/voidstone-progress";
import { useClearChallengeStepProgress } from "../../state/challenge-progress";
=======
import { useAtomValue } from "jotai";
import { pobCodeAtom } from "../../state/pob-code";
import { routeSelector } from "../../state/route";
import { routeFilesSelector } from "../../state/route-files";
>>>>>>> upstream/main
import { borderListStyles, interactiveStyles } from "../../styles";
import { trackEvent } from "../../utility/telemetry";
import styles from "./styles.module.css";
import classNames from "classnames";
import React, { useState } from "react";
import {
  FaBars,
  FaBook,
  FaGithub,
  FaLayerGroup,
  FaMap,
  FaSlidersH,
  FaTachometerAlt,
  FaTrophy,
  FaUndoAlt,
} from "react-icons/fa";
<<<<<<< HEAD
import { useNavigate, useLocation } from "react-router-dom";
=======
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useAtomCallback } from "jotai/utils";
import { gemProgressFamily } from "../../state/gem-progress";
import { routeProgressFamily } from "../../state/route-progress";
import { sectionCollapseFamily } from "../../state/section-collapse";
>>>>>>> upstream/main

interface NavbarItemProps {
  label: string;
  icon?: React.ReactNode;
  expand: boolean;
  active?: boolean;
  onClick: () => void;
}

function NavbarItem({ label, expand, icon, active, onClick }: NavbarItemProps) {
  return (
    <button
      onClick={onClick}
      className={classNames(styles.navItem, styles.navElement, {
        [styles.expand]: expand,
        [styles.active]: active && !expand,
        [borderListStyles.item]: expand,
        [interactiveStyles.activePrimary]: active,
        [interactiveStyles.activeSecondary]: !active && !expand,
        [interactiveStyles.hoverPrimary]: expand,
      })}
    >
      {icon}
      {label}
    </button>
  );
}

interface NavbarProps {}

export function Navbar({}: NavbarProps) {
  const [navExpand, setNavExpand] = useState<boolean>(false);
  const navigate = useNavigate();
  const location = useLocation();

<<<<<<< HEAD
  const clearRouteProgress = useClearRouteProgress();
  const clearGemProgress = useClearGemProgress();
  const clearCollapseProgress = useClearCollapseProgress();
  const clearVoidstoneProgress = useClearVoidstoneProgress();
  const clearChallengeProgress = useClearChallengeStepProgress();

  const go = (path: string) => {
    navigate(path);
    setNavExpand(false);
  };

  const isActive = (path: string) => location.pathname === path;
=======
  const clipboardRoute = useAtomCallback(async (get) => {
    const route = await get(routeSelector);
    const pobCode = get(pobCodeAtom);

    const output =
      pobCode === null
        ? [...route, `pob-code:none`]
        : [...route, `pob-code:${pobCode}`];
    navigator.clipboard.writeText(JSON.stringify(output));
  });

  const reset = useAtomCallback((_get, set) => {
    set(routeProgressFamily.clear);
    set(gemProgressFamily.clear);
    set(sectionCollapseFamily.clear);
  });

  const routeFiles = useAtomValue(routeFilesSelector);
>>>>>>> upstream/main

  return (
    <div
      className={classNames(styles.navbar, { [styles.expand]: navExpand })}
    >
      <div
        className={classNames(styles.navHolder, { [styles.expand]: navExpand })}
      >
        {/* Hamburger */}
        <button onClick={() => setNavExpand(!navExpand)}>
          <FaBars
            aria-label="Menu"
<<<<<<< HEAD
            className={classNames(styles.navIcon, interactiveStyles.activePrimary)}
=======
            className={classNames(
              styles.navIcon,
              interactiveStyles.activePrimary,
            )}
>>>>>>> upstream/main
            display="block"
          />
        </button>

        <div
          className={classNames(styles.navMain, { [styles.expand]: navExpand })}
        >
          <div
            className={classNames(styles.navItems, { [styles.expand]: navExpand })}
          >
            <NavbarItem
              label="Dashboard"
              expand={navExpand}
              active={isActive("/")}
              icon={<FaTachometerAlt className="inlineIcon" />}
              onClick={() => go("/")}
            />
            <NavbarItem
              label="Route"
              expand={navExpand}
              active={isActive("/route")}
              icon={<FaMap className="inlineIcon" />}
              onClick={() => go("/route")}
            />
            <NavbarItem
              label="Campaign"
              expand={navExpand}
              active={isActive("/campaign")}
              icon={<FaBook className="inlineIcon" />}
              onClick={() => go("/campaign")}
            />
            <NavbarItem
              label="Atlas"
              expand={navExpand}
              active={isActive("/atlas")}
              icon={<FaLayerGroup className="inlineIcon" />}
              onClick={() => go("/atlas")}
            />
            <NavbarItem
              label="Challenges"
              expand={navExpand}
              active={isActive("/challenges")}
              icon={<FaTrophy className="inlineIcon" />}
              onClick={() => go("/challenges")}
            />
            <NavbarItem
              label="Build"
              expand={navExpand}
              active={isActive("/build")}
              icon={<FaSlidersH className="inlineIcon" />}
              onClick={() => go("/build")}
            />
            {/* ── Utility items (expand-only) ─────────── */}
            <NavbarItem
              label="Reset Progress"
              expand={navExpand}
              icon={<FaUndoAlt className="inlineIcon" />}
              onClick={() => {
<<<<<<< HEAD
                clearRouteProgress();
                clearGemProgress();
                clearCollapseProgress();
                clearVoidstoneProgress();
                clearChallengeProgress();
=======
                reset();
>>>>>>> upstream/main
                setNavExpand(false);
              }}
            />
            <NavbarItem
              label="GitHub"
              expand={navExpand}
              icon={<FaGithub className="inlineIcon" />}
              onClick={() => {
<<<<<<< HEAD
                trackEvent({
				  name: "github",
				 });
                window.open(
                  "https://github.com/p3gasus-dev/exile-progression",
                  "_blank"
                );
=======
                clipboardRoute();
                trackEvent({ name: "3rd-Party Export" });
                toast.success("Exported to Clipboard");
                setNavExpand(false);
              }}
            />
            <NavbarItem
              label="Project on Github"
              expand={navExpand}
              icon={<FaGithub className={classNames("inlineIcon")} />}
              onClick={() => {
                window
                  .open(
                    "https://github.com/HeartofPhos/exile-leveling",
                    "_blank",
                  )
                  ?.focus();
>>>>>>> upstream/main
                setNavExpand(false);
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
