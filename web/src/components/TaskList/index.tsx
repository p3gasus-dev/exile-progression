import { useAtom } from "jotai";
import { borderListStyles, interactiveStyles } from "../../styles";
import styles from "./styles.module.css";
import classNames from "classnames";
import type { WritableAtom } from "jotai";

export type StepHighlight = "boss" | "pinnacle" | "ascend";

interface TaskItemProps {
  children?: React.ReactNode;
<<<<<<< HEAD
  isCompletedState?: RecoilState<boolean>;
  highlight?: StepHighlight;
  onToggle?: (complete: boolean) => void;
=======
  isCompletedState?: WritableAtom<boolean, [boolean], void>;
>>>>>>> upstream/main
}

function TaskListItem({ children, isCompletedState, highlight, onToggle }: TaskItemProps) {
  const [isCompleted, setIsCompleted] = isCompletedState
    ? useAtom(isCompletedState)
    : [undefined, undefined];

  return (
    <li
      tabIndex={0}
      className={classNames(
        borderListStyles.item,
        interactiveStyles.hoverPrimary,
        styles.listItem,
        {
          [styles.completed]: isCompleted,
<<<<<<< HEAD
          [styles.highlightBoss]: highlight === "boss",
          [styles.highlightPinnacle]: highlight === "pinnacle",
          [styles.highlightAscend]: highlight === "ascend",
        }
=======
        },
>>>>>>> upstream/main
      )}
      onClick={() => {
        if (setIsCompleted) {
          const next = !isCompleted;
          setIsCompleted(next);
          if (onToggle) onToggle(next);
        }
      }}
    >
      {children}
    </li>
  );
}

export interface TaskListProps {
  items?: (TaskItemProps & { key?: React.Key })[];
}

export function TaskList({ items }: TaskListProps) {
  return (
    <ol className={classNames(styles.list)}>
      {items &&
        items.map(({ key, children, ...rest }, i) => (
          <TaskListItem key={key || i} {...rest}>
            <span aria-hidden className={classNames(styles.bullet)}>
              {`${i + 1}`.padStart(2, "0")}.
            </span>
            <div className={classNames(styles.task)}>{children}</div>
          </TaskListItem>
        ))}
    </ol>
  );
}
