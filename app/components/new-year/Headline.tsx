import { OFFER } from "./offer";
import styles from "./newYear.module.css";

const [LINE_ONE, LINE_TWO] = OFFER.headline.split(". ");

/** The offer headline with its second sentence in the site yellow. */
export default function Headline() {
  return <>{`${LINE_ONE}. `}<span className={`heading-font ${styles.accent}`}>{LINE_TWO}</span></>;
}
