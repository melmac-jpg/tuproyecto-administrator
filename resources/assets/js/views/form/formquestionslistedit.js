/**
* Class FormQuestionsListEditView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.FormQuestionsListEditView = Backbone.View.extend({
        el: '#form-content',
        // templateResultCount: _.template( ($('#browse-result-count-tpl').html() || '') ),
        events: {
            //
        },
        parameters: {
			dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            var _this = this;

            // extends parameters
            if( opts !== undefined && _.isObject(opts.parameters) ){
                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            this.$wrapperQuestion = this.$('.container-question');

            // Events Listeners
			this.listenTo( this.collection, 'change', this.render );
			this.listenTo( this.collection, 'add', this.addQuestion );
			this.listenTo( this.collection, 'reset', this.addQuestions );
			this.listenTo( this.collection, 'request', this.loadSpinner);
			this.listenTo( this.collection, 'sync', this.responseServer);
        },

        render: function () {
            //
        },
        /**
		* fires libraries js and functions
		*/
        ready: function () {
            if( typeof window.initComponent.configEllipsis == 'function' ){
                window.initComponent.configEllipsis();
            }

            if( typeof window.initComponent.icheckTrigger == 'function' ){
                window.initComponent.icheckTrigger();
            }
        },

        addQuestion: function (question) {
            var renderQuestion = '';

            switch( question.get('tipo_pregunta_encuesta') ) {
                case window._tp.typeQuestionSurvey['open']: renderQuestion = 'templateOpenQuestion'; break;
                case window._tp.typeQuestionSurvey['single']: renderQuestion = 'templateSingleQuestion'; break;
                case window._tp.typeQuestionSurvey['multiple']: renderQuestion = 'templateMultipleQuestion'; break;
                case window._tp.typeQuestionSurvey['upload']: renderQuestion = 'templateUploadQuestion'; break;
                case window._tp.typeQuestionSurvey['matriz']: renderQuestion = 'templateMatrizQuestion'; break;
                default: renderQuestion = 'templateOpenQuestion'; break;
            }
console.log('model: ', this.model.get('codigo_grupo_pregunta_encuesta'));
            if(question.get('codigo_grupo_pregunta_encuesta') == this.model.get('codigo_grupo_pregunta_encuesta')){
                var view = new app.FormQuestionsItemView({
                    model: question,
                    className: 'tile-stats',
                    parameters: {
                        data: {
                            version: this.parameters.data['version'],
                            codigo_grupo_pregunta_encuesta: this.model.get('codigo_grupo_pregunta_encuesta')
                        },
                        renderTemplate: renderQuestion,
                    }
                });

                this.$wrapperQuestion.append( view.render().el );

                if( (this.collection.indexOf(question) + 1) >= this.collection.length ) {
                    this.ready();
                }
            }
        },

        addQuestions: function () {
            this.$wrapperQuestion.html('');
            this.collection.forEach( this.addQuestion, this );
        },

        /**
		* Load spinner on the request
		*/
		loadSpinner: function ( target, xhr, opts ) {
			window.Misc.setSpinner( this.$wrapperQuestion );
		},

        /**
		* response of the server
		*/
		responseServer: function ( target, resp, opts ) {
			window.Misc.removeSpinner({
				'wrap': this.$wrapperQuestion,
				'direct': false
			});
		}
    });

})(jQuery, this, this.document);
