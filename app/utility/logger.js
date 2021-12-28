import Bugsnag from "@bugsnag/expo";
import Constants from "expo-constants";

const log = (error) => Bugsnag.notify(error);

const start = async () => Bugsnag.start(
    {
        releaseStage: Constants.manifest.releaseChannel?.toUpperCase() || 'Local-Env',
    });

export default {log, start};
