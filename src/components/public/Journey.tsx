import { JOURNEY } from '@/lib/journey';
import { JourneyRoute } from '@/components/motion/JourneyRoute';
import { T } from '@/components/public/LanguageProvider';

const OFFSETS = ['md:ml-0', 'md:ml-[38%]', 'md:ml-[14%]', 'md:ml-[46%]', 'md:ml-[24%]'];

/** `short` keeps the three stops the home page needs. */
export function Journey({ short = false }: { short?: boolean }) {
  const stops = short ? JOURNEY.filter((stop) => stop.highlight) : JOURNEY;

  return (
    <JourneyRoute>
      <ol className="relative">
        {stops.map((stop, i) => (
          <li
            key={stop.role.en}
            className={`flex gap-5 pb-20 last:pb-0 md:max-w-[620px] md:gap-8 md:pb-28 ${OFFSETS[i % OFFSETS.length]}`}
          >
            <span
              data-stop-dot
              data-passed="true"
              aria-hidden="true"
              className="mt-1.5 h-5 w-5 shrink-0 rounded-full border-[3px] border-cobalt bg-paper transition-[background-color,scale] duration-500 ease-out-expo data-[passed=true]:scale-125 data-[passed=true]:bg-spark md:mt-2.5"
            />
            <div data-stop-text>
              <p className="text-[15px] text-ink/75 md:text-[16px]">
                <T en={stop.period.en} id={stop.period.id} />
              </p>
              <h3 className="title mt-1 text-[24px] md:text-[36px]">
                <T en={stop.role.en} id={stop.role.id} />
              </h3>
              <p className="mt-2 text-[16px] font-medium md:text-[18px]">{stop.place}</p>
              {!short && (
                <p className="mt-3 max-w-[46ch] text-[16px] leading-[1.55]">
                  <T en={stop.summary.en} id={stop.summary.id} />
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </JourneyRoute>
  );
}
