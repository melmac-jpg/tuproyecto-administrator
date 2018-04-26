/**
* Class FormPageItemView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.FormPageItemView = Backbone.View.extend({
        // tagName: 'section',
        templatePage: _.template( ( $('#add-item-page-tpl').html()  || '' ) ),
        templateActions: _.template( ( $('#actions-question-tpl').html()  || '' ) ),
        events: {
            //
        },
        parameters: {
            data: {},
            groups: [],
			dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            // extend parameters
			if(!_.isUndefined(opts) && _.isObject(opts.parameters)){
                this.parameters = $.extend({}, this.parameters, opts.parameters);
            }
            // Init model
            this.formQuestionsList = new app.FormQuestionsList();
            this.formQuestionGroupModel = new app.FormQuestionGroupModel();

			// Events Listener
			this.listenTo( this.model, 'change', this.render );
        },

        render: function () {
            var attributes = {};
			attributes['page'] = this.model.get('pagina_grupo_pregunta');

			this.$el.html( this.templatePage(attributes) );
            this.$('.add-actions-container').html( this.templateActions() );

            // this.referenceViews();
            this.onGroupList();
			return this;
        },

        // Render reference views
        referenceViews: function () {
            this.$wrapperGroups = this.$('.container-group');
        },

        onGroupList: function () {
            this.formGroupView = new app.FormGroupView({
				// model: this.model,
                // collection: this.collection,
                parameters: {
                    data: {
                        groups: this.parameters.data['groups'],
                        version: this.parameters.data['version']
                    }
                }
			});

            this.formGroupView.render();
            // this.collection
            // this.$wrapperGroups.append( view.render().el );
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            //complete proccess
            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': false
            });
        }
    });

})(jQuery, this, this.document);
