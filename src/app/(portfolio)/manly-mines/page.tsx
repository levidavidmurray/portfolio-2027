import ProjectHeader from "@/components/ProjectHeader";
import VideoPlayer from "@/components/VideoPlayer";

export default function ManlyMinesPage() {
    return (
        <article>
            <VideoPlayer playbackId="PNbcymNUOknFFCQANxwehXOcILi01z5Tg8tOXYopOQFs" />

            <ProjectHeader title="Manly Mines">
                <span>Godot</span>
            </ProjectHeader>

            <p className="mb-4">
                {/* This project started from me looking for an excuse to implement diegetic interactions.
                I then started wondering how immersive I could make something as simple as milking a cow. */}
            </p>

            <section>
                {/* <h3>Designing the milking mechanic</h3> */}
                {/* Screenshots, development notes, etc. */}
            </section>

            <section>
                {/* <h3>Bottle station interactions</h3> */}
            </section>
        </article>
    )
}