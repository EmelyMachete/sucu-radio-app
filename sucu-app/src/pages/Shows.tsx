import { ArrowLeft, ArrowRight } from 'lucide-react';
import weeklyBanner from '../assets/weekly-banner.png';
import { AdSlot } from '../components/AdSlot';
import { StationFooter } from '../components/StationFooter';
import { StationHeader } from '../components/StationHeader';
import { schedule } from '../data/schedule';
import { Link } from 'react-router-dom';

export function Shows() {
  return (
    <main className="weekly-page">
      <StationHeader showLiveClock weekly />
      <AdSlot
        videoSrc="https://scontent-jnb2-1.cdninstagram.com/o1/v/t2/f2/m86/AQPg4lDW1zOOs03iwGgubPsb_ju5qGjCvKsfAFkGtT3eEbpqPWDxvmfq_sVbfl2wiwCQ9TWvHjHNOUnwIFiy2i9mb-Zmsecsutallyc.mp4?_nc_cat=111&_nc_sid=5e9851&_nc_ht=scontent-jnb2-1.cdninstagram.com&_nc_ohc=6jN0r1H2Fc4Q7kNvwHZMSMv&efg=eyJ2ZW5jb2RlX3RhZyI6Inhwdl9wcm9ncmVzc2l2ZS5JTlNUQUdSQU0uQ0xJUFMuQzMuMzYwLmRhc2hfYmFzZWxpbmVfM192MSIsInhwdl9hc3NldF9pZCI6MTc4OTY5NDIxNzAzODIxOTAsImFzc2V0X2FnZV9kYXlzIjozMjcsInZpX3VzZWNhc2VfaWQiOjEwMDk5LCJkdXJhdGlvbl9zIjoyNSwidXJsZ2VuX3NvdXJjZSI6Ind3dyJ9&ccb=17-1&vs=b1295c6501b93d4d&_nc_vs=HBksFQIYUmlnX3hwdl9yZWVsc19wZXJtYW5lbnRfc3JfcHJvZC8zNDQ3NjAyRjdDMENDMDJCOTlERjczNEU2OUI2NjNBOV92aWRlb19kYXNoaW5pdC5tcDQVAALIARIAFQIYUWlnX3hwdl9wbGFjZW1lbnRfcGVybWFuZW50X3YyLzJGNDI2OUU1NTFDMkRENkMxQjBDMDdBRDlDREY3MUE4X2F1ZGlvX2Rhc2hpbml0Lm1wNBUCAsgBEgAoABgAGwOIB3VzZV9vaWwBMRJwcm9ncmVzc2l2ZV9yZWNpcGUBMRJjb3B5X3NhbXBsZV9ncm91cHMBMRUAACbc_YyKksvKPxUCKAJDMywXQDlMzMzMzM0YEmRhc2hfYmFzZWxpbmVfM192MREAdf4HZeadAQA&_nc_gid=-mBCTrdRmZ4XrhU5HoOAEQ&_nc_map=urlgen_bucketless&_nc_zt=28&_nc_ct=FQQlBhUKAA&_nc_enc=U3P7txS9sq93eEe1kr6HkFTuIt6kws-ypo2sR_4GAiqNfwUJS6juSMiOeGwxT1IIHf6k-HvfeG6VZ8Px4mMtCsQLtBHWxY_kA3zAV7Kd2qtfcNGOEfyCm6oAq64&oh=00_AQW0AuucWsIA7nVYkbWlNEtuaJ6Hw3PgAoggAan25EoUcg&oe=6B286AC0"
        videoTitle="SUCU Radio SA open auditions reel"
      />
      <section className="weekly-content">
        <h1 className="visually-hidden">SUCU Radio SA Weekly Shows</h1>
        <img className="weekly-artwork" src={weeklyBanner} alt="Weekly Shows, Monday to Sunday" />
        <div className="weekly-timetable" aria-label="Weekly programme timetable">
          {schedule.map((show) => (
            <div className="timetable-row" key={`${show.start}-${show.name}`}>
              <time>{show.start} - {show.end}</time>
              <strong>{show.name}</strong>
            </div>
          ))}
        </div>
        <p className="news-schedule"><strong>News</strong> every hour, <strong>Headlines</strong> every ½ hour</p>
        <nav className="shows-page-navigation" aria-label="Weekly shows navigation">
          <Link to="/"><ArrowLeft aria-hidden="true" /><span>Back to <strong>Streamer</strong></span></Link>
          <Link to="/contact" aria-label="Contact SUCU Radio SA"><ArrowRight aria-hidden="true" /></Link>
        </nav>
      </section>
      <StationFooter />
    </main>
  );
}
