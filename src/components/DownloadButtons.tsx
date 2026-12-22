import { Link } from 'react-router-dom';
import { ArrowDownToLine, ArrowDownRight, ExternalLink } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import StarBorder from './react-bits/StarBorder';

export function DownloadButtons() {
  const { playStore, apk } = siteConfig;

  return (
    <div className="flex flex-wrap items-center gap-3">
      <StarBorder>
        {playStore.isLive && playStore.href ? (
          <a href={playStore.href} data-download-spark className="site-primary-action" target="_blank" rel="noopener noreferrer">
            Get it on Google Play <ExternalLink className="size-4" aria-hidden="true" />
          </a>
        ) : (
          <Link to="/download#apk" data-download-spark className="site-primary-action">
            <ArrowDownToLine className="size-4" aria-hidden="true" />{apk.isAvailable ? 'Get the Android APK' : 'Check release availability'}
          </Link>
        )}
      </StarBorder>
      <a className="site-secondary-action" href="/play/">Play in browser · iPhone</a>
      <Link to="#practice" className="site-secondary-action">Try a flick <ArrowDownRight className="size-4" aria-hidden="true" /></Link>
    </div>
  );
}
