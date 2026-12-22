import ProjectHeader from "@/components/ProjectHeader";
import VideoPlayer from "@/components/VideoPlayer";

export default function ProjectBlackwallPage() {
    return (
        <article>
            <VideoPlayer playbackId="a01umsA02As8NYW7RO00bJJkIkZhXIIEDrNLdUCjhyu8xE" />

            <ProjectHeader title="Project Blackwall">
                <span>Godot</span>
            </ProjectHeader>

            <p className="mb-4">
                {/* This project started from me looking for an excuse to implement diegetic interactions.
                I then started wondering how immersive I could make something as simple as milking a cow. */}
            </p>

            <section>
                <h3>TODO</h3>
                {/* Screenshots, development notes, etc. */}
            </section>

            <section>
                <h3>TODO</h3>
            </section>
        </article>
    )
}