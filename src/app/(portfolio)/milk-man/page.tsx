import ProjectHeader from "@/components/ProjectHeader";
import VideoPlayer from "@/components/VideoPlayer";

export default function MilkManPage() {
    return (
        <article>
            <VideoPlayer playbackId="V76loa81SJWc5wZjnvbcHnJRXDioFPHQiiuWaf7GQeM" />

            <ProjectHeader title="Milk Man">
                <span>Godot</span>
            </ProjectHeader>

            <p>
              This project started from me looking for an excuse to implement diegetic interactions after playing Schedule I.
              I figured I'd see how immersive of an experience I could build around milking a cow.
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