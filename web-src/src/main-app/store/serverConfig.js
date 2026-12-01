import {axiosInstance} from '@/common/utils/axios_utils';

export default {
    namespaced: true,

    state: {
        serverName: null,
        enableScriptTitles: null,
        version: null,
        outputLimits: null
    },

    mutations: {
        SET_CONFIG(state, config) {
            state.serverName = config.title;
            state.version = config.version;
            state.enableScriptTitles = config.enableScriptTitles;
            state.outputLimits = config.outputLimits;
        }
    },

    actions: {
        init({commit}) {
            axiosInstance.get('conf').then(({data: config}) => {
                commit('SET_CONFIG', config);
            });
        }
    }
}