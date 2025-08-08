<UseLowPowerMode
    el={
        <video
            width="1920"
            height="1080"
            preload="metadata"
            playsInline
            muted
            loop
            autoPlay
            className="absolute top-0 left-0 -z-10 pointer-events-none h-full w-full object-cover object-top"
            poster="***URL***"
        >
            <source src="***URL***" type="video/mp4" />
            Your browser does not support the video tag.
        </video>
    }
    fallbackEl={
        <Image
            src="***URL***"
            alt="Clouds Background"
            priority
            width={1920}
            height={1080}
            className="absolute top-0 left-0 -z-10 pointer-events-none h-full w-full object-cover object-top"
        />
    }
/>;
