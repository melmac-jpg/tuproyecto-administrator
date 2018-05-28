/**
* Class FormQuestionsListView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.FormQuestionsListView = Backbone.View.extend({
        tagName: 'section',
        templateActions: _.template( ( $('#actions-question-tpl').html()  || '' ) ),
        // templateResultCount: _.template( ($('#browse-result-count-tpl').html() || '') ),
        // events: {
        //     'click .add-question': 'onModalQuestion'
        // },
        parameters: {
            data:{},
			dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            // extends parameters
            if( opts !== undefined && _.isObject(opts.parameters) ){
                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            // Events Listeners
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

            if($('#question-'+question.get('numero_pregunta_encuesta')).length == 0){
                var view = new app.FormQuestionsItemView({
                    model: question,
                    tagName: 'section',
                    id: 'question-'+question.get('numero_pregunta_encuesta'),
                    className: 'tile-stats',
                    collection: this.collection,
                    parameters: {
                        data: _.extend({}, this.parameters.data),
                        renderTemplate: renderQuestion,
                    }
                });
                this.$el.append( view.render().el );

                if( this.$el.parents('#group-'+this.parameters.data['codigo_grupo_pregunta_encuesta']).length == 0 ){
                    this.$('#question-'+question.get('numero_pregunta_encuesta')).after('<div class="add-page-question-container text-center">'+ this.templateActions() +'</div>');
                }

                this.ready();
            }
        },

        addQuestions: function () {
            this.$el.html('');
            this.collection.forEach( this.addQuestion, this );
        },

        /**
		* Load spinner on the request
		*/
		loadSpinner: function ( target, xhr, opts ) {
			window.Misc.setSpinner( this.$el );
		},

        /**
		* response of the server
		*/
		responseServer: function ( target, resp, opts ) {
			window.Misc.removeSpinner({
				'wrap': this.$el,
				'direct': false
			});
		}
    });

})(jQuery, this, this.document);
