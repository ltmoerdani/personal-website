import './styles/atmos.css';
import { DraftCanvas } from './DraftCanvas';

/**
 * Decorative background layers for one section (see styles/atmos.css).
 * The parent needs `has-atmos`. Pick only what the section needs:
 *   grid     drafting grid, faded at the edges
 *   lamp     the grid brightens around the pointer (desktop only)
 *   aurora   three slow drifting lights (dark sections; `paper` for pale ones)
 *   spill    soft light from the dark section above
 *   ruler    tick ruler along the top edge, draws in on scroll
 *   canvas   construction lines drawn live (hero only)
 */
export function Atmos({
  grid = false,
  lamp = false,
  aurora = false,
  paper = false,
  spill = false,
  ruler = false,
  vignette = false,
  canvas = false,
}: {
  grid?: boolean;
  lamp?: boolean;
  aurora?: boolean;
  paper?: boolean;
  spill?: boolean;
  ruler?: boolean;
  vignette?: boolean;
  canvas?: boolean;
}) {
  return (
    <div className={`h-atmos ${paper ? 'is-paper' : ''}`} aria-hidden="true" data-lamp={lamp ? '' : undefined}>
      {aurora && (
        <div className="h-atmos__aurora">
          <i />
          <i />
          <i />
        </div>
      )}
      {spill && <div className="h-atmos__spill" />}
      {vignette && <div className="h-atmos__vignette" />}
      {grid && <div className="h-atmos__grid" />}
      {lamp && (
        <>
          <div className="h-atmos__lamp" />
          <div className="h-atmos__lit" />
        </>
      )}
      {canvas && <DraftCanvas />}
      {ruler && <div className="h-atmos__ruler" />}
    </div>
  );
}
