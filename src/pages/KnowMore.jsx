import '../_stylesheets/knowmore.scss';
import knowmoreImg from '../_assets/knowmore.png';
import Back from '../_assets/back.png';
import { Link } from 'react-router-dom';

export default function KnowMore() {
	return (
		<div className="knowmore-container">
			<Link className='back' to="/"><img src={Back} alt="Back" /></Link>
            <div className="meet-container">
				<div className="text-area">
					<h1 className="header">Meet Hoda ElAraby</h1>
                    <div className='divider'></div>
					<p className="sub-header">
						I am Hoda ElAraby, a womb healer, a somatic guide, and the founder
						of ŪSET.
					</p>
					<p className="body-text">
						For more than 25 years, I worked in the corporate world of Business
						Development, Sales, and Marketing. From the outside, it looked like
						a success story, but from the inside, there was a quiet ache. A
						whisper inside my soul that told me life was meant to be more than
						just targets and achievements. A voice that whispered, "Something is
						missing!"
					</p>
				</div>
				<img className="hoda-image" src={knowmoreImg} alt="Hoda ElAraby" />
			</div>
			<div className="calling-container">
				<div className="left-text">
					<h1 className="header">
						This is not just my profession, it is my calling...
					</h1>
				</div>
				<div className="right-text">
					<p className="body-text">
						In 2010, I started listening to that voice which led me to a deep
						inner journey of healing, embodiment and feminine wisdom. By 2015, I
						had fully stepped into my true path, guiding women back to
						themselves.
					</p>

					<p className="body-text">
						Over the years, my journey has taken me through countless healing
						modalities:
					</p>
					<ul className="modalities-list">
						<li>Somatic Therapy &amp; Yoga</li>
						<li>Womb Healing &amp; Breath Work</li>
						<li>Family &amp; Systemic Constellation</li>
						<li>NLP &amp; Enneagram</li>
						<li>Energy &amp; Emotional Healing Practices</li>
					</ul>

					<p className="body-text">
						Each layer of my studies was not just knowledge; it was integration.
						My own healing became the foundation of the space I now hold for
						other women.
					</p>

					<p className="body-text">
						Today, I stand as a woman devoted to truth, freedom, beauty and
						embodied wisdom. I am not only a healer; I'm also a voice that
						reminds women everywhere that your womb is not silent. It is your
						gateway to memory, creativity, and power. It is your compass.
					</p>

					<p className="body-text">
						When a woman reconnects with her womb, she reconnects with her
						truth, her freedom and her divine essence.
					</p>

					<p className="body-text">
						My mission is to help women reconnect with their bodies, release old
						wounds, and embody their full sovereignty.
					</p>

					<p className="body-text">
						This is not just my profession; it is my calling...
					</p>
				</div>
			</div>
		</div>
	);
}
